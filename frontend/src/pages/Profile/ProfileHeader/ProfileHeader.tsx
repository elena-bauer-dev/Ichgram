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

        <ProfileStatus
          posts={129}
          followers={9993}
          following={59}
        />

        <ProfileInfo
          bio={[
            '• Гарантия помощи с трудоустройством в ведущие IT-компании',
            '• Выпускники зарабатывают от 45k евро',
            'БЕСПЛАТНАЯ ... more',
          ]}
          website="https://bit.ly/3rpIlbh"
        />
      </div>
    </section>
  );
}