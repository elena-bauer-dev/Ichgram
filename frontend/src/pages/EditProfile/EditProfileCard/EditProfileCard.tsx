import { useRef } from 'react';
import styles from './EditProfileCard.module.scss';

import ProfileImageUpload from '../ProfileImageUpload/ProfileImageUpload';

type EditProfileCardProps = {
  image: string;
  username: string;
  bio: string;
  onImageChange: (image: string) => void;
};

export default function EditProfileCard({
  image,
  username,
  bio,
  onImageChange,
}: EditProfileCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file || !file.type.startsWith('image/')) return;

    const imageUrl = URL.createObjectURL(file);
    onImageChange(imageUrl);
  };

  return (
    <div className={styles.profileCard}>
      <ProfileImageUpload
        image={image}
        alt={`${username} profile avatar`}
      />

      <div className={styles.profileCardInfo}>
        <h2 className={styles.profileCardUsername}>{username}</h2>

        <p className={styles.profileCardBio}>{bio}</p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        hidden
      />

      <button
        className={styles.uploadButton}
        type="button"
        onClick={() => fileInputRef.current?.click()}
      >
        New photo
      </button>
    </div>
  );
}
