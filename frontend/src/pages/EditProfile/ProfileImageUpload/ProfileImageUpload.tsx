import styles from './ProfileImageUpload.module.scss';

type ProfileImageUploadProps = {
  image: string;
  alt: string;
};

export default function ProfileImageUpload({
  image,
  alt,
}: ProfileImageUploadProps) {
  return (
    <div className={styles.imageUpload}>
      <img
        className={styles.profileImage}
        src={image}
        alt={alt}
      />
    </div>
  );
}
