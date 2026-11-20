import styles from './ProfileActions.module.scss';

export default function ProfileActions() {
  return (
    <div className={styles.profileActions}>
      <button
        className={styles.editButton}
        type="button"
      >
        Edit profile
      </button>
    </div>
  );
}
