import styles from './Profile.module.scss';

import ProfileHeader from './ProfileHeader/ProfileHeader';
import ProfilePosts from './ProfilePosts/ProfilePosts';

export default function Profile() {
  return (
    <div className={styles.profile}>
      <ProfileHeader />
      <ProfilePosts />
    </div>
  );
}
