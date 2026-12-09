import styles from './ProfileHeader.module.scss';

import ProfileAvatar from '../ProfileAvatar/ProfileAvatar';
import ProfileInfo from '../ProfileInfo/ProfileInfo';
import ProfileStatus from '../ProfileStatus/ProfileStatus';
import ProfileActions from '../ProfileActions/ProfileActions';
import { getAvatar } from '../../../utils/getAvatar';

type ProfileHeaderProps = {
  username: string;
  fullName: string;
  avatar?: string;
  bio?: string;
  website?: string;
  postsCount: number;
  followersCount: number;
  followingCount: number;
  isMe: boolean;
  isFollowing: boolean;
  onToggleFollow: () => void;
  onMessage: () => void;
};

export default function ProfileHeader({
  username,
  fullName,
  avatar,
  bio,
  website,
  postsCount,
  followersCount,
  followingCount,
  isMe,
  isFollowing,
  onToggleFollow,
  onMessage,
}: ProfileHeaderProps) {
  return (
    <section className={styles.profileHeader}>
      <div className={styles.avatarSection}>
        <ProfileAvatar
          image={getAvatar(avatar)}
          alt={`${username} avatar`}
        />
      </div>

      <div className={styles.profileDetails}>
        <div className={styles.profileTop}>
          <h2 className={styles.username}>{username}</h2>
          <ProfileActions
            isMe={isMe}
            isFollowing={isFollowing}
            onToggleFollow={onToggleFollow}
            onMessage={onMessage}
          />
        </div>

        <div className={styles.profileStatus}>
          <ProfileStatus
            posts={postsCount}
            followers={followersCount}
            following={followingCount}
          />
        </div>

        <div className={styles.profileInfo}>
          <ProfileInfo
            fullName={fullName}
            bio={bio ? bio.split(/\r?\n/) : []}
            website={website || ''}
          />
        </div>
      </div>
    </section>
  );
}
