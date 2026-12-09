import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import EmojiPicker from 'emoji-picker-react';
import styles from './PostModal.module.scss';
import Avatar from '../UIcomponents/Avatar/Avatar';
import { SmileIcon } from '../UIcomponents/Icons/Icons';
import CommentIcon from '../../assets/icons/interface/comments.svg';
import LikeIcon from '../../assets/icons/interface/like.svg';
import LikeFilledIcon from '../../assets/icons/interface/like-filled.svg';
// import coachAvatar from '../../assets/images/Avatars/coach.jpg';
// import societyAvatar from '../../assets/images/Avatars/fsssociety.jpg';
// import itcareerhubAvatar from '../../../assets/icons/navigation/ich-logo.svg';
import { apiFetch } from '../../config/apiFetch';
import { useAppSelector } from '../../app/hooks';
import { getAvatar } from '../../utils/getAvatar';
import { formatPostTime } from '../../utils/formatTime';
import type { ApiComment, ApiPost } from '../../types/post';

type PostModalProps = {
  postId: string;
  onClose: () => void;
  onChange?: (post: ApiPost) => void;
  onDelete?: (postId: string) => void;
};

export default function PostModal({
  postId,
  onClose,
  onChange,
  onDelete,
}: PostModalProps) {
  const me = useAppSelector((state) => state.auth.user);

  const [post, setPost] = useState<ApiPost | null>(null);
  const [comments, setComments] = useState<ApiComment[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editedCaption, setEditedCaption] = useState('');
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isLikeLoading, setIsLikeLoading] = useState(false);

  const commentInputRef = useRef<HTMLInputElement>(null);
  const latestPost = useRef<ApiPost | null>(null);

  useEffect(() => {
    let ignore = false;

    Promise.all([
      apiFetch<{ post: ApiPost }>(`/api/posts/${postId}`),
      apiFetch<{ comments: ApiComment[] }>(`/api/comments/${postId}`),
    ])
      .then(([postData, commentsData]) => {
        if (ignore) return;
        latestPost.current = postData.post;
        setPost(postData.post);
        setComments(commentsData.comments);
      })
      .catch((err: Error) => {
        if (!ignore) setError(err.message);
      });

    return () => {
      ignore = true;
    };
  }, [postId]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const updatePost = (change: (current: ApiPost) => ApiPost) => {
    if (!latestPost.current) return;
    const next = change(latestPost.current);
    latestPost.current = next;
    setPost(next);
    onChange?.(next);
  };

  const handleLike = async () => {
    if (!post || isLikeLoading) return;

    const wasLiked = post.isLiked;
    setIsLikeLoading(true);
    try {
      await apiFetch(`/api/likes/${post._id}`, {
        method: wasLiked ? 'DELETE' : 'POST',
      });
      updatePost((current) => ({
        ...current,
        isLiked: !wasLiked,
        likesCount: current.likesCount + (wasLiked ? -1 : 1),
      }));
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setIsLikeLoading(false);
    }
  };

  const handleAddComment = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!post || !commentText.trim()) return;

    try {
      const data = await apiFetch<{ comment: ApiComment }>(
        `/api/comments/${post._id}`,
        { method: 'POST', body: JSON.stringify({ text: commentText.trim() }) },
      );
      setComments((prev) => [data.comment, ...prev]);
      setCommentText('');
      updatePost((current) => ({
        ...current,
        commentsCount: current.commentsCount + 1,
      }));
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleDelete = async () => {
    if (!post) return;
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      await apiFetch(`/api/posts/${post._id}`, { method: 'DELETE' });
      onDelete?.(post._id);
      onClose();
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleEdit = () => {
    if (!post) return;
    setEditedCaption(post.caption ?? '');
    setIsOptionsOpen(false);
    setIsEditOpen(true);
  };

  const handleSaveEdit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!post) return;

    try {
      const data = await apiFetch<{ post: ApiPost }>(`/api/posts/${post._id}`, {
        method: 'PATCH',
        body: JSON.stringify({ caption: editedCaption.trim() }),
      });
      updatePost(() => data.post);
      setIsEditOpen(false);
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const postUrl = post
    ? `/profile/${post.author.username}?post=${post._id}`
    : '';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${postUrl}`);
      alert('Post link copied!');
    } catch {
      alert('Could not copy the link.');
    }
    setIsOptionsOpen(false);
  };

  const isOwnPost = Boolean(post && me && post.author._id === me._id);
  const image = post?.media.find((item) => item.type === 'image');

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
    >
      <button
        type="button"
        className={styles.closeButton}
        onClick={onClose}
        aria-label="Close post"
      >
        ×
      </button>

      <div
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
      >
        {!post ? (
          <p className={styles.state}>{error ?? 'Loading...'}</p>
        ) : (
          <>
            <div className={styles.postImage}>
              {image && (
                <img
                  src={image.url}
                  alt={post.caption || `Post by ${post.author.username}`}
                />
              )}
            </div>

            <div className={styles.postInfo}>
              <header className={styles.postHeader}>
                <Link
                  to={`/profile/${post.author.username}`}
                  className={styles.authorLink}
                  onClick={onClose}
                >
                  <Avatar
                    image={getAvatar(post.author.avatar)}
                    alt={post.author.username}
                    size={32}
                  />
                  <span>{post.author.username}</span>
                </Link>

                <button
                  type="button"
                  className={styles.optionsButton}
                  onClick={() => setIsOptionsOpen(true)}
                  aria-label="Post options"
                >
                  ...
                </button>
              </header>

              <div className={styles.comments}>
                {post.caption && (
                  <div className={styles.postCaption}>
                    <Avatar
                      image={getAvatar(post.author.avatar)}
                      alt={post.author.username}
                      size={32}
                    />
                    <div className={styles.captionContent}>
                      <strong>{post.author.username}</strong>
                      <span>{post.caption}</span>
                    </div>
                  </div>
                )}

                {comments.map((comment) => (
                  <div
                    className={styles.comment}
                    key={comment._id}
                  >
                    <Avatar
                      image={getAvatar(comment.author.avatar)}
                      alt={comment.author.username}
                      size={27}
                    />

                    <div className={styles.commentContent}>
                      <div className={styles.commentText}>
                        <div className={styles.commentMessage}>
                          <strong>{comment.author.username}</strong>
                          <span>{comment.text}</span>
                        </div>
                      </div>

                      <div className={styles.commentMeta}>
                        <span className={styles.commentTime}>
                          {formatPostTime(comment.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.postActions}>
                <button
                  type="button"
                  onClick={handleLike}
                  aria-label={post.isLiked ? 'Unlike post' : 'Like post'}
                  aria-pressed={post.isLiked}
                  className={post.isLiked ? styles.liked : ''}
                >
                  <img
                    src={post.isLiked ? LikeFilledIcon : LikeIcon}
                    alt=""
                  />
                </button>

                <button
                  type="button"
                  aria-label="Comment on post"
                  onClick={() => commentInputRef.current?.focus()}
                >
                  <img
                    className={styles.commentIcon}
                    src={CommentIcon}
                    alt=""
                  />
                </button>
              </div>

              <div className={styles.likes}>
                <strong>{post.likesCount.toLocaleString('en-US')} likes</strong>
              </div>

              <div className={styles.postDate}>
                {new Date(post.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>

              <form
                className={styles.addComment}
                onSubmit={handleAddComment}
              >
                <button
                  type="button"
                  className={styles.emojiButton}
                  onClick={() => setIsEmojiPickerOpen((prev) => !prev)}
                  aria-label="Open emoji picker"
                >
                  <SmileIcon size={22} />
                </button>

                {isEmojiPickerOpen && (
                  <div className={styles.emojiPicker}>
                    <EmojiPicker
                      onEmojiClick={(emojiData) => {
                        setCommentText((prev) => prev + emojiData.emoji);
                        setIsEmojiPickerOpen(false);
                      }}
                      width={260}
                      height={280}
                      skinTonesDisabled
                      previewConfig={{ showPreview: false }}
                      searchPlaceHolder="Search emoji..."
                    />
                  </div>
                )}

                <input
                  ref={commentInputRef}
                  type="text"
                  placeholder="Add comment..."
                  value={commentText}
                  maxLength={1000}
                  onChange={(event) => setCommentText(event.target.value)}
                  aria-label="Add a comment"
                />

                <button
                  type="submit"
                  disabled={!commentText.trim()}
                >
                  Send
                </button>
              </form>
            </div>
          </>
        )}
      </div>

      {isOptionsOpen && post && (
        <div
          className={styles.optionsOverlay}
          onClick={(event) => {
            event.stopPropagation();
            setIsOptionsOpen(false);
          }}
        >
          <div
            className={styles.optionsMenu}
            onClick={(event) => event.stopPropagation()}
          >
            {isOwnPost && (
              <>
                <button
                  type="button"
                  className={styles.deleteButton}
                  onClick={handleDelete}
                >
                  Delete
                </button>

                <button
                  type="button"
                  onClick={handleEdit}
                >
                  Edit
                </button>
              </>
            )}

            <Link
              to={postUrl}
              onClick={() => setIsOptionsOpen(false)}
            >
              Go to post
            </Link>

            <button
              type="button"
              onClick={handleCopyLink}
            >
              Copy link
            </button>

            <button
              type="button"
              onClick={() => setIsOptionsOpen(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {isEditOpen && post && (
        <div
          className={styles.editOverlay}
          onClick={(event) => {
            event.stopPropagation();
            setIsEditOpen(false);
          }}
        >
          <div
            className={styles.editModal}
            onClick={(event) => event.stopPropagation()}
          >
            <header className={styles.editHeader}>
              <h2>Edit post</h2>

              <button
                type="button"
                onClick={() => setIsEditOpen(false)}
                aria-label="Close edit window"
              >
                ×
              </button>
            </header>

            <form
              className={styles.editForm}
              onSubmit={handleSaveEdit}
            >
              <textarea
                value={editedCaption}
                onChange={(event) => setEditedCaption(event.target.value)}
                placeholder="Write a caption..."
                maxLength={2200}
                autoFocus
              />

              <div className={styles.editActions}>
                <button
                  type="button"
                  className={styles.cancelEditButton}
                  onClick={() => setIsEditOpen(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className={styles.saveEditButton}
                  disabled={editedCaption.trim() === (post.caption ?? '')}
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
