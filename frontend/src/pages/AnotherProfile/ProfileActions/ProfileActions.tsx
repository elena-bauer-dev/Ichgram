import styles from './ProfileActions.module.scss';

export default function ProfileActions() {
  return (
    <div className={styles.profileActions}>
      <button
        className={styles.followButton}
        type="button"
      >
        Follow
      </button>
      <button className={styles.messageButton}>Message</button>
    </div>
  );
}
