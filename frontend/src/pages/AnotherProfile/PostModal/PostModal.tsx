import styles from './PostModal.module.scss';

import Avatar from '../../../components/Avatar/Avatar';

import comments from '../../../assets/icons/interface/comments.svg';
import like from '../../../assets/icons/navigation/notifications.svg';

import type { Post } from '../../Profile/types';

type PostModalProps = {
  post: Post;
  username: string;
  avatar: string;
  onClose: () => void;
};

export default function PostModal({
  post,
  username,
  avatar,
  onClose,
}: PostModalProps) {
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

          <div className={styles.comments}>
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
                    <strong>{comment.username}</strong>
                    <span>{comment.text}</span>
                  </div>

                  <div className={styles.commentMeta}>
                    <span>{comment.time}</span>
                    <span>Likes: {comment.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.postActions}>
            <button
              type="button"
              aria-label="Like post"
            >
              <img
                src={like}
                alt="like"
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

          <div className={styles.addComment}>
            <span>☺</span>
            <span>Add comment...</span>
            <button type="button">Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}
 