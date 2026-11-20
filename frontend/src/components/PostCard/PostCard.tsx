import styles from './PostCard.module.scss';

import Like from '../../assets/icons/navigation/notifications.svg';
import Comment from '../../assets/icons/interface/comments.svg';

type PostCardProps = {
  username: string;
  avatar: string;
  postTime: string;
  image: string;
  likes: number;
  caption: string;
  comments: number;
};

export default function PostCard({
  username,
  avatar,
  postTime,
  image,
  likes,
  caption,
  comments,
}: PostCardProps) {
  return (
    <article className={styles.postCard}>
      <header className={styles.postHeader}>
        <div className={styles.userInfo}>
          <img
            className={styles.userAvatar}
            src={avatar}
            alt={username}
          />

          <div className={styles.postMeta}>
            <span className={styles.username}>{username}</span>

            <span className={styles.postTime}>· {postTime} ·</span>
          </div>

          <button
            className={styles.followButton}
            type="button"
          >
            follow
          </button>
        </div>
      </header>

      <div className={styles.imageWrapper}>
        <img
          className={styles.postImage}
          src={image}
          alt={`Post by ${username}`}
        />
      </div>

      <div className={styles.postActions}>
        <button
          className={styles.actionButton}
          type="button"
          aria-label="Like"
        >
          <img
            src={Like}
            alt=""
          />
        </button>

        <button
          className={styles.actionButton}
          type="button"
          aria-label="Comment"
        >
          <img
            src={Comment}
            alt=""
          />
        </button>
      </div>

      <div className={styles.postStatus}>
        <strong>{likes.toLocaleString('en-US')} likes</strong>
      </div>

      <div className={styles.postCaption}>
        <strong className={styles.captionUsername}>{username}</strong>

        <span className={styles.captionText}>{caption}</span>
      </div>

      <div className={styles.postComments}>
        <span className={styles.commentPreview}>heyyyyy</span>

        <span className={styles.moreComments}>| M... more</span>
      </div>

      <button
        className={styles.viewComments}
        type="button"
      >
        View all comments ({comments})
      </button>
      <div className={styles.postDivider}></div>
    </article>
  );
}
