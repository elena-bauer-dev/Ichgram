import styles from './EditProfileCard.module.scss';

import ProfileImageUpload from '../ProfileImageUpload/ProfileImageUpload';

type EditProfileCardProps = {
  image: string;
  username: string;
  bio: string;
};

export default function EditProfileCard({
  image,
  username,
  bio,
}: EditProfileCardProps) {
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

      <button
        className={styles.uploadButton}
        type="button"
      >
        New photo
      </button>
    </div>
  );
}
