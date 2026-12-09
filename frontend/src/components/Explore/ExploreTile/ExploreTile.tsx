import styles from './ExploreTile.module.scss';

type ExploreTileProps = {
  image: string;
  size?: 'normal' | 'tall' | 'wide';
  onClick: () => void;
};

export default function ExploreTile({
  image,
  size = 'normal',
  onClick,
}: ExploreTileProps) {
  return (
    <button
      type="button"
      className={`${styles.tile} ${styles[size]}`}
      onClick={onClick}
    >
      <img
        src={image}
        alt="Explore publication"
      />
    </button>
  );
}
