import styles from './EditProfile.module.scss';

import EditProfileHeader from './EditProfileHeader/EditProfileHeader';
import EditProfileCard from './EditProfileCard/EditProfileCard';
import EditProfileForm from './EditProfileForm/EditProfileForm';

import avatarImage from '../../assets/images/avatars/avatar.svg';
import { useState } from 'react';

export default function EditProfile() {
  const [avatar, setAvatar] = useState(avatarImage);
  return (
    <div className={styles.editProfile}>
      <div className={styles.editProfileContent}>
        <EditProfileHeader />

        <EditProfileCard
          image={avatar}
          username="ichschool"
          bio="Гарантия помощи с трудоустройством в ведущие IT-компании"
          onImageChange={setAvatar}
        />

        <EditProfileForm />
      </div>
    </div>
  );
}
