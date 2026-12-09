import styles from './ProfileActions.module.scss';
import { useNavigate } from 'react-router-dom';

type ProfileActionsProps = {
  isMe: boolean;
  isFollowing: boolean;
  onToggleFollow: () => void;
  onMessage: () => void;
};

export default function ProfileActions({
  isMe,
  isFollowing,
  onToggleFollow,
  onMessage,
}: ProfileActionsProps) {
  const navigate = useNavigate();

  if (isMe) {
    return (
      <div className={styles.profileActions}>
        <button
          className={styles.editButton}
          type="button"
          onClick={() => navigate('/accounts/edit')}
        >
          Edit profile
        </button>
      </div>
    );
  }

  return (
    <div className={styles.profileActions}>
      <button
        className={isFollowing ? styles.followingButton : styles.followButton}
        type="button"
        onClick={onToggleFollow}
      >
        {isFollowing ? 'Following' : 'Follow'}
      </button>

      <button
        className={styles.messageButton}
        type="button"
        onClick={onMessage}
      >
        Message
      </button>
    </div>
  );
}
