import styles from './PostModal.module.scss';
import ichLogo from '../../../assets/icons/navigation/ich-logo.svg';
import Avatar from '../../../components/Avatar/Avatar';
import comments from '../../../assets/icons/interface/comments.svg';
import like from '../../../assets/icons/navigation/notifications.svg';
// import coachAvatar from '../../assets/images/Avatars/coach.jpg';
// import societyAvatar from '../../assets/images/Avatars/fsssociety.jpg';
// import itcareerhubAvatar from '../../../assets/icons/navigation/ich-logo.svg';
import { useState } from 'react';
import type { Post } from '../types.ts';

type PostModalProps = {
  post: Post;
  onClose: () => void;
};

export default function PostModal({ post, onClose }: PostModalProps) {
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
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
      {isOptionsOpen && (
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
            <button
              type="button"
              className={styles.deleteButton}
            >
              Delete
            </button>

            <button type="button">Edit</button>
            <button type="button">Go to post</button>
            <button type="button">Copy link</button>

            <button
              type="button"
              onClick={() => setIsOptionsOpen(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
