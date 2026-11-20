import styles from './ExploreTile.module.scss';

type ExploreTileProps = {
  image: string;
  size?: 'normal' | 'tall' | 'wide';
};

export default function ExploreTile({
  image,
  size = 'normal',
}: ExploreTileProps) {
  return (
    <div className={`${styles.tile} ${styles[size]}`}>
      <img
        src={image}
        alt="Explore publication"
      />
    </div>
  );
}
