import styles from './PostActions.module.scss';

import LikeIcon from '../../../assets/icons/interface/like.svg';
import CommentIcon from '../../../assets/icons/interface/comments.svg';
import LikeFilledIcon from '../../../assets/icons/interface/like-filled.svg';

type PostActionsProps = {
  isLiked: boolean;
  likes: number;
  commentsCount: number;
  onLike: () => void;
  onComment: () => void;
};

export default function PostActions({
  isLiked,
  likes,
  commentsCount,
  onLike,
  onComment,
}: PostActionsProps) {
  return (
    <div className={styles.postActions}>
      <div className={styles.actions}>
        <button
          className={`${styles.actionButton} ${isLiked ? styles.liked : ''}`}
          type="button"
          onClick={onLike}
          aria-label={isLiked ? 'Unlike' : 'Like'}
          aria-pressed={isLiked}
        >
          <img
            src={isLiked ? LikeFilledIcon : LikeIcon}
            alt=""
          />
        </button>

        <button
          className={styles.actionButton}
          type="button"
          onClick={onComment}
          aria-label="Open comments"
        >
          <img
            src={CommentIcon}
            alt=""
          />
        </button>
      </div>

      <strong>{likes.toLocaleString('en-US')} likes</strong>
      <span>{commentsCount} comments</span>
    </div>
  );
}
