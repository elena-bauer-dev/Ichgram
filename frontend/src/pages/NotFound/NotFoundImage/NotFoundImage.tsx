import styles from './NotFoundImage.module.scss';

import errorImage from '../../../assets/images/photos/phone.png';

export default function NotFoundImage() {
  return (
    <div className={styles.notFoundImage}>
      <img
        className={styles.errorImage}
        src={errorImage}
        alt="404 Page Not Found illustration"
      />
    </div>
  );
}
