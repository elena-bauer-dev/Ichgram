import { Link } from 'react-router-dom';
import styles from './PostCard.module.scss';

// import Like from '../../../assets/icons/navigation/notifications.svg';
// import Comment from '../../../assets/icons/interface/comments.svg';

import PostActions from '../PostInteractions/PostActions';
import { getAvatar } from '../../../utils/getAvatar';

type PostCardProps = {
  username: string;
  avatar: string;
  postTime: string;
  image: string;
  likes: number;
  isLiked: boolean;
  caption: string;
  commentsCount: number;
  isFollowing: boolean;
  showFollow?: boolean;
  onLike: () => void;
  onOpen: () => void;
  onFollow: () => void;
};

export default function PostCard({
  username,
  avatar,
  postTime,
  image,
  likes,
  isLiked,
  caption,
  commentsCount,
  isFollowing,
  showFollow = true,
  onLike,
  onOpen,
  onFollow,
}: PostCardProps) {
  return (
    <article className={styles.postCard}>
      <header className={styles.postHeader}>
        <div className={styles.userInfo}>
          <Link to={`/profile/${username}`}>
            <img
              className={styles.userAvatar}
              src={getAvatar(avatar)}
              alt={username}
            />
          </Link>

          <div className={styles.postMeta}>
            <Link
              to={`/profile/${username}`}
              className={styles.username}
            >
              {username}
            </Link>

            <span className={styles.postTime}>· {postTime} ·</span>
          </div>

          {showFollow && (
            <button
              className={styles.followButton}
              type="button"
              onClick={onFollow}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          )}
        </div>
      </header>

      <button
        type="button"
        className={styles.imageWrapper}
        onClick={onOpen}
      >
        <img
          className={styles.postImage}
          src={image}
          alt={`Post by ${username}`}
        />
      </button>

      <PostActions
        isLiked={isLiked}
        likes={likes}
        commentsCount={commentsCount}
        onLike={onLike}
        onComment={onOpen}
      />

      {caption && (
        <p className={styles.postCaption}>
          <strong className={styles.captionUsername}>{username}</strong>
          <span className={styles.captionText}>{caption}</span>
        </p>
      )}

      <button
        className={styles.viewComments}
        type="button"
        onClick={onOpen}
      >
        View all comments ({commentsCount})
      </button>

      <div className={styles.postDivider}></div>
    </article>
  );
}
