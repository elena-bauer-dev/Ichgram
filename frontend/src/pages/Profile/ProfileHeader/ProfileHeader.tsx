import styles from './ProfileHeader.module.scss';

import ProfileAvatar from '../ProfileAvatar/ProfileAvatar';
import ProfileInfo from '../ProfileInfo/ProfileInfo';
import ProfileStatus from '../ProfileStatus/ProfileStatus';
import ProfileActions from '../ProfileActions/ProfileActions';

import avatarImage from '../../../assets/images/avatars/avatar.svg';

export default function ProfileHeader() {
  return (
    <section className={styles.profileHeader}>
      <div className={styles.avatarSection}>
        <ProfileAvatar
          image={avatarImage}
          alt="IT Career Hub profile avatar"
        />
      </div>

      <div className={styles.profileDetails}>
        <div className={styles.profileTop}>
          <h2 className={styles.username}>itcareerhub</h2>
          <ProfileActions />
        </div>
        <div className={styles.profileStatus}>
          <ProfileStatus
            posts={129}
            followers={9993}
            following={59}
          />
        </div>

        <div className={styles.profileInfo}>
          <ProfileInfo
            bio={[
              '• Guaranteed career support and job placement at leading IT companies',
              '• Graduates earn from €45K per year',
              '• Free consultation',
            ]}
            website="https://itcareerhub.de/ru/o-nas"
          />
        </div>
      </div>
    </section>
  );
}
