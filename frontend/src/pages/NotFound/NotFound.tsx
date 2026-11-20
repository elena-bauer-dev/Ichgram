import styles from './NotFound.module.scss';

import NotFoundImage from './NotFoundImage/NotFoundImage';
import NotFoundContent from './NotFoundContent/NotFoundContent';

export default function NotFound() {
  return (
    <section className={styles.notFound}>
      <div className={styles.notFoundContent}>
        <NotFoundImage />
        <NotFoundContent />
      </div>
    </section>
  );
}
