import styles from './ProfileStatus.module.scss';

type ProfileStatusProps = {
  posts: number;
  followers: number;
  following: number;
};

export default function ProfileStatus({
  posts,
  followers,
  following,
}: ProfileStatusProps) {
  return (
    <div className={styles.profileStatus}>
      <div className={styles.statItem}>
        <span className={styles.statValue}>{posts}</span>
        <span className={styles.statLabel}>posts</span>
      </div>

      <div className={styles.statItem}>
        <span className={styles.statValue}>{followers}</span>
        <span className={styles.statLabel}>followers</span>
      </div>

      <div className={styles.statItem}>
        <span className={styles.statValue}>{following}</span>
        <span className={styles.statLabel}>following</span>
      </div>
    </div>
  );
}
