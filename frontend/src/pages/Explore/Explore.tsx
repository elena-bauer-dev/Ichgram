import styles from './Explore.module.scss';

import ExploreGrid from '../../components/Explore/ExploreGrid/ExploreGrid';

export default function Explore() {
  return (
    <main className={styles.explore}>
      <ExploreGrid />
    </main>
  );
}
