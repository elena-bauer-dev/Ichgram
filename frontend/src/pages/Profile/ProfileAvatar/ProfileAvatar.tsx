import styles from './ProfileAvatar.module.scss';

type ProfileAvatarProps = {
  image: string;
  alt: string;
};

export default function ProfileAvatar({ image, alt }: ProfileAvatarProps) {
  return (
    <div className={styles.avatarBorder}>
      <div className={styles.avatarGlow}></div>

      <div className={styles.avatarWrapper}>
        <img
          className={styles.avatarImage}
          src={image}
          alt={alt}
        />
      </div>
    </div>
  );
}
