import { useLocation, useNavigate } from 'react-router-dom';
import type { FormEvent } from 'react';
import styles from './PostModal.module.scss';
import EmojiPicker from 'emoji-picker-react';
import ichLogo from '../../../assets/icons/navigation/ich-logo.svg';
import Avatar from '../../../components/UIcomponents/Avatar/Avatar.tsx';
import comments from '../../../assets/icons/interface/comments.svg';
import LikeIcon from '../../../assets/icons/interface/like.svg';
import LikeFilledIcon from '../../../assets/icons/interface/like-filled.svg';
// import coachAvatar from '../../assets/images/Avatars/coach.jpg';
// import societyAvatar from '../../assets/images/Avatars/fsssociety.jpg';
// import itcareerhubAvatar from '../../../assets/icons/navigation/ich-logo.svg';
import { useState, useRef, useEffect } from 'react';
import type { Post } from '../types.ts';

type PostModalProps = {
  post: Post;
  isLiked: boolean;
  onClose: () => void;
  onDelete: (postId: number) => void;
  onUpdate: (postId: number, caption: string) => void;
  onLike: () => void;
  onAddComment: (postId: number, text: string) => void;
  onCommentLike: (postId: number, commentId: number) => void;
};

export default function PostModal({
  post,
  isLiked,
  onClose,
  onDelete,
  onUpdate,
  onLike,
  onAddComment,
  onCommentLike,
}: PostModalProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editedCaption, setEditedCaption] = useState(post.caption);

  const [commentText, setCommentText] = useState('');
  const commentInputRef = useRef<HTMLInputElement>(null);
  const commentsListRef = useRef<HTMLDivElement>(null);

  const handleDelete = () => {
    const isConfirmed = window.confirm(
      'Are you sure you want to delete this post?',
    );

    if (!isConfirmed) return;

    onDelete(post.id);
  };

  const handleEdit = () => {
    setEditedCaption(post.caption);
    setIsOptionsOpen(false);
    setIsEditOpen(true);
  };

  const handleCopyLink = async () => {
    const postUrl = `${window.location.origin}${location.pathname}?post=${post.id}`;

    try {
      await navigator.clipboard.writeText(postUrl);

      setIsOptionsOpen(false);
      alert('Post link copied!');
    } catch (error) {
      console.error('Failed to copy post link:', error);
      alert('Could not copy the link.');
    }
  };

  const handleGoToPost = () => {
    setIsOptionsOpen(false);

    navigate(`${location.pathname}?post=${post.id}`);
  };
  const handleSaveEdit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedCaption = editedCaption.trim();

    if (!trimmedCaption) return;

    onUpdate(post.id, trimmedCaption);
    setIsEditOpen(false);
  };

  useEffect(() => {
    setEditedCaption(post.caption);
  }, [post.id, post.caption]);

  useEffect(() => {
    const container = commentsListRef.current;

    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [post.comments]);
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
        <div className={styles.postImage}>
          <img
            src={post.image}
            alt={post.caption}
          />
        </div>

        <div className={styles.postInfo}>
          <header className={styles.postHeader}>
            <div className={`${styles.logoRing} ${styles.logoRingSmall}`}>
              <div className={styles.logoGlow} />

              <div className={styles.logoInner}>
                <img
                  src={ichLogo}
                  alt="IT Career Hub"
                />
              </div>
            </div>

            <span>itcareerhub</span>
            <button
              type="button"
              className={styles.optionsButton}
              onClick={() => setIsOptionsOpen(true)}
              aria-label="Post options"
            >
              ...
            </button>
          </header>

          <div className={styles.postCaption}>
            <div className={styles.logoRing}>
              <div className={styles.logoGlow} />

              <div className={styles.logoInner}>
                <img
                  src={ichLogo}
                  alt="IT Career Hub"
                />
              </div>
            </div>

            <div className={styles.captionContent}>
              <strong>itcareerhub</strong>
              <span>{post.caption}</span>
            </div>
          </div>

          <div
            className={styles.comments}
            ref={commentsListRef}
          >
            {post.comments.map((comment) => (
              <div
                className={styles.comment}
                key={comment.id}
              >
                <Avatar
                  image={comment.avatar}
                  alt={comment.username}
                  size={27}
                />

                <div className={styles.commentContent}>
                  <div className={styles.commentText}>
                    <div className={styles.commentMessage}>
                      <strong>{comment.username}</strong>
                      <span>{comment.text}</span>
                    </div>

                    <button
                      type="button"
                      className={styles.commentLikeButton}
                      onClick={() => onCommentLike(post.id, comment.id)}
                      aria-label={
                        comment.isLiked ? 'Unlike comment' : 'Like comment'
                      }
                      aria-pressed={comment.isLiked}
                    >
                      <img
                        src={comment.isLiked ? LikeFilledIcon : LikeIcon}
                        alt=""
                      />
                    </button>
                  </div>

                  <div className={styles.commentMeta}>
                    <span className={styles.commentTime}>{comment.time}</span>

                    <span className={styles.commentLikes}>
                      Likes: {comment.likes}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.postActions}>
            <button
              type="button"
              onClick={onLike}
              aria-label={isLiked ? 'Unlike post' : 'Like post'}
              aria-pressed={isLiked}
              className={isLiked ? styles.liked : ''}
            >
              <img
                src={isLiked ? LikeFilledIcon : LikeIcon}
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
                src={comments}
                alt=""
              />
            </button>
          </div>

          <div className={styles.likes}>
            <strong>{post.likes.toLocaleString('en-US')} likes</strong>
          </div>

          <div className={styles.postDate}>{post.date}</div>

          <form
            className={styles.addComment}
            onSubmit={(event) => {
              event.preventDefault();

              onAddComment(post.id, commentText);
              setCommentText('');
            }}
          >
            <button
              type="button"
              className={styles.emojiButton}
              onClick={() => setIsEmojiPickerOpen((prev) => !prev)}
              aria-label="Open emoji picker"
            >
              ☺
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
                  previewConfig={{
                    showPreview: false,
                  }}
                  searchPlaceHolder="Search emoji..."
                />
              </div>
            )}

            <input
              ref={commentInputRef}
              type="text"
              placeholder="Add comment..."
              value={commentText}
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
      </div>
      {isOptionsOpen && (
        <div
          className={styles.optionsOverlay}
          onClick={() => setIsOptionsOpen(false)}
        >
          <div
            className={styles.optionsMenu}
            onClick={(event) => event.stopPropagation()}
          >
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

            <button
              type="button"
              onClick={handleGoToPost}
            >
              Go to post
            </button>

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

      {isEditOpen && (
        <div
          className={styles.editOverlay}
          onClick={() => setIsEditOpen(false)}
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
                  disabled={
                    !editedCaption.trim() ||
                    editedCaption.trim() === post.caption
                  }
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
