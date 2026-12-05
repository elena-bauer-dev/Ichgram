import styles from './ProfileHeader.module.scss';

import ProfileAvatar from '../ProfileAvatar/ProfileAvatar';
import ProfileInfo from '../ProfileInfo/ProfileInfo';
import ProfileStatus from '../ProfileStatus/ProfileStatus';
import ProfileActions from '../ProfileActions/ProfileActions';

import type { ProfileData } from '../profileData';

type ProfileHeaderProps = {
  profile: ProfileData;
  isFollowing: boolean;
  onToggleFollow: () => void;
  onMessage: () => void;
};

export default function ProfileHeader({
  profile,
  isFollowing,
  onToggleFollow,
  onMessage,
}: ProfileHeaderProps) {
  return (
    <section className={styles.profileHeader}>
      <div className={styles.avatarSection}>
        <ProfileAvatar
          image={profile.avatar}
          alt={`${profile.username} profile avatar`}
        />
      </div>

      <div className={styles.profileDetails}>
        <div className={styles.profileTop}>
          <h2 className={styles.username}>{profile.username}</h2>
          <ProfileActions
            isFollowing={isFollowing}
            onToggleFollow={onToggleFollow}
            onMessage={onMessage}
          />
        </div>

        <ProfileStatus
          posts={profile.posts.length}
          followers={profile.followers}
          following={profile.following}
        />

        <ProfileInfo
          bio={[profile.description]}
          website={profile.website}
        />
      </div>
    </section>
  );
}
