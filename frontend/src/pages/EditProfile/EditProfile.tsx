import styles from './EditProfile.module.scss';

import EditProfileHeader from './EditProfileHeader/EditProfileHeader';
import EditProfileCard from './EditProfileCard/EditProfileCard';
import EditProfileForm from './EditProfileForm/EditProfileForm';

import avatarImage from '../../assets/images/avatars/avatar.svg';

export default function EditProfile() {
  return (
    <div className={styles.editProfile}>
      <div className={styles.editProfileContent}>
        <EditProfileHeader />

        <EditProfileCard
          image={avatarImage}
          username="ichschool"
          bio="Гарантия помощи с трудоустройством в ведущие IT-компании"
        />

        <EditProfileForm />
      </div>
    </div>
  );
}
