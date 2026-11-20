import styles from './AllUpdates.module.scss';
import CheckIcon from './CheckIcon';

export default function AllUpdates() {
  return (
    <section className={styles.allUpdates}>
      <CheckIcon className={styles.checkIcon} />

      <h2>You've seen all the updates</h2>

      <p>You have viewed all new publications</p>
    </section>
  );
}
