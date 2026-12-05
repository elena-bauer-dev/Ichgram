import styles from './PostModal.module.scss';

import { useState, useRef, useEffect } from 'react';
import type { FormEvent } from 'react';
import EmojiPicker from 'emoji-picker-react';

import Avatar from '../../../components/UIcomponents/Avatar/Avatar';

import comments from '../../../assets/icons/interface/comments.svg';
import LikeIcon from '../../../assets/icons/interface/like.svg';
import LikeFilledIcon from '../../../assets/icons/interface/like-filled.svg';

import type { Post } from '../../Profile/types';

type PostModalProps = {
  post: Post;
  username: string;
  avatar: string;
  isLiked: boolean;
  onClose: () => void;
  onLike: () => void;
  onCommentLike: (postId: number, commentId: number) => void;
  onAddComment: (postId: number, text: string) => void;
};

export default function PostModal({
  post,
  username,
  avatar,
  isLiked,
  onClose,
  onLike,
  onCommentLike,
  onAddComment,
}: PostModalProps) {
  const [commentText, setCommentText] = useState('');
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);

  const commentInputRef = useRef<HTMLInputElement>(null);
  const commentsListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = commentsListRef.current;

    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [post.comments]);

  const handleSubmitComment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!commentText.trim()) return;

    onAddComment(post.id, commentText);
    setCommentText('');
    setIsEmojiPickerOpen(false);
  };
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
            <Avatar
              image={avatar}
              alt={username}
              size={35}
            />
            <span>{username}</span>
          </header>

          <div className={styles.postCaption}>
            <Avatar
              image={avatar}
              alt={username}
              size={35}
            />

            <div className={styles.captionContent}>
              <strong>{username}</strong>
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
                    <span>Likes: {comment.likes}</span>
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
            >
              <img
                src={isLiked ? LikeFilledIcon : LikeIcon}
                alt=""
              />
            </button>

            <button
              type="button"
              aria-label="Comment on post"
            >
              <img
                className={styles.commentIcon}
                src={comments}
                alt="comment"
              />
            </button>
          </div>

          <div className={styles.likes}>
            <strong>{post.likes} likes</strong>
          </div>

          <div className={styles.postDate}>{post.date}</div>

          <form
            className={styles.addComment}
            onSubmit={handleSubmitComment}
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
                  skinTonesDisabled
                  onEmojiClick={(emojiData) => {
                    setCommentText((prev) => prev + emojiData.emoji);
                    commentInputRef.current?.focus();
                  }}
                />
              </div>
            )}

            <input
              ref={commentInputRef}
              type="text"
              placeholder="Add comment..."
              value={commentText}
              onChange={(event) => setCommentText(event.target.value)}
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
    </div>
  );
}
