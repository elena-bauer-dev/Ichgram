import styles from './ExploreGrid.module.scss';
import ExploreTile from '../ExploreTile/ExploreTile';

import Car from '../../../assets/images/photos/car.jpg';
import Beach from '../../../assets/images/photos/beach.jpg';
import City from '../../../assets/images/photos/city.jpg';
import Hiker from '../../../assets/images/photos/hiker.jpg';
import Dragon from '../../../assets/images/photos/dragon.jpg';
import Road from '../../../assets/images/photos/road.jpg';
import Workshop from '../../../assets/images/photos/workshop.jpg';
import Photographer from '../../../assets/images/photos/photographer.jpg';
import Umbrella from '../../../assets/images/photos/umbrella.jpg';
import Mountains from '../../../assets/images/photos/mountains.jpg';

const images = [
  { id: 1, src: Car, size: 'normal' },
  { id: 2, src: Beach, size: 'normal' },
  { id: 3, src: City, size: 'tall' },
  { id: 4, src: Hiker, size: 'normal' },
  { id: 5, src: Dragon, size: 'normal' },
  { id: 6, src: Road, size: 'tall' },
  { id: 7, src: Workshop, size: 'normal' },
  { id: 8, src: Photographer, size: 'normal' },
  { id: 9, src: Umbrella, size: 'normal' },
  { id: 10, src: Mountains, size: 'normal' },
] as const;

export default function ExploreGrid() {
  return (
    <section className={styles.exploreGrid}>
      {images.map((image) => (
        <ExploreTile
          key={image.id}
          image={image.src}
          size={image.size}
        />
      ))}
    </section>
  );
}
