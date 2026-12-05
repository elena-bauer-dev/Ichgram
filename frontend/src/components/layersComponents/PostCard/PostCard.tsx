import styles from './PostCard.module.scss';

// import Like from '../../../assets/icons/navigation/notifications.svg';
// import Comment from '../../../assets/icons/interface/comments.svg';

import PostActions from '../PostInteractions/PostActions';
import Comments from '../PostInteractions/Comments';

import type { Comment } from '../../../types/post';

type PostCardProps = {
  username: string;
  avatar: string;
  postTime: string;
  image: string;
  likes: number;
  isLiked: boolean;
  caption: string;
  comments: Comment[];
  commentsCount?: number;
  isCommentsOpen: boolean;
  onLike: () => void;
  onComment: () => void;
  onAddComment: (text: string) => void;
  isFollowing: boolean;
  showFollow?: boolean;
  onFollow: () => void;
};

export default function PostCard({
  username,
  avatar,
  postTime,
  image,
  likes,
  isLiked,
  isFollowing,
  caption,
  comments,
  commentsCount,
  showFollow = true,
  isCommentsOpen,
  onLike,
  onComment,
  onFollow,
  onAddComment,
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

      <div className={styles.imageWrapper}>
        <img
          className={styles.postImage}
          src={image}
          alt={`Post by ${username}`}
        />
      </div>

      <PostActions
        isLiked={isLiked}
        likes={likes}
        commentsCount={commentsCount ?? comments.length}
        onLike={onLike}
        onComment={onComment}
      />

      <div className={styles.postCaption}>
        <strong className={styles.captionUsername}>{username}</strong>

        <span className={styles.captionText}>{caption}</span>
      </div>

      {isCommentsOpen && (
        <Comments
          comments={comments}
          onAddComment={onAddComment}
        />
      )}

      <button
        className={styles.viewComments}
        type="button"
        onClick={onComment}
      >
        {isCommentsOpen
          ? 'Hide comments'
          : `View all comments (${commentsCount ?? comments.length})`}
      </button>

      <div className={styles.postDivider}></div>
    </article>
  );
}
