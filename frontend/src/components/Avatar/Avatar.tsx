import styles from './Avatar.module.scss';

type AvatarProps = {
  image: string;
  alt: string;
  size?: number;
  glow?: boolean;
};

export default function Avatar({ image, alt, size = 27 }: AvatarProps) {
  return (
    <div
      className={styles.avatar}
      style={{ width: size, height: size }}
    >
      <img
        src={image}
        alt={alt}
      />
    </div>
  );
}
