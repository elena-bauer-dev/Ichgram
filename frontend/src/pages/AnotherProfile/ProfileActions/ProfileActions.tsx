import styles from './ProfileActions.module.scss';

type ProfileActionsProps = {
  isFollowing: boolean;
  onToggleFollow: () => void;
  onMessage: () => void;
};

export default function ProfileActions({
  isFollowing,
  onToggleFollow,
  onMessage,
}: ProfileActionsProps) {
  return (
    <div className={styles.profileActions}>
      <button
        className={styles.followButton}
        type="button"
        onClick={onToggleFollow}
      >
        {isFollowing ? 'Following' : 'Follow'}
      </button>
      <button
        className={styles.messageButton}
        onClick={onMessage}
      >
        Message
      </button>
    </div>
  );
}
