import styles from './NotFoundContent.module.scss';

export default function NotFoundContent() {
  return (
    <div className={styles.notFoundText}>
      <h1 className={styles.errorTitle}>Oops! Page Not Found (404 Error)</h1>

      <p className={styles.errorDescription}>
        We're sorry, but the page you're looking for doesn't seem to exist.
        <br />
        If you typed the URL manually, please double-check the spelling.
        <br />
        If you clicked on a link, it may be outdated or broken.
      </p>
    </div>
  );
}
