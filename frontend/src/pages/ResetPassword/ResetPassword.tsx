import styles from './ResetPassword.module.scss';
import ICHGRAM from '../../assets/icons/decorative/ICHGRAM.png';
import TROUBLE from '../../assets/icons/decorative/Trouble.svg';
import Button from '../../components/UIcomponents/Button/Button';
import { Link } from 'react-router-dom';

export default function ResetPassword() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <img
          className={styles.logo}
          src={ICHGRAM}
          alt="ICHGRAM"
        />
      </header>

      <main className={styles.wrapper}>
        <div className={styles.forgotPasswordCard}>
          <div className={styles.cardContent}>
            <div className={styles.lockIcon}>
              <img
                src={TROUBLE}
                alt="Lock"
              />
            </div>

            <h2 className={styles.cardTitle}>Trouble logging in?</h2>

            <p className={styles.cardDescription}>
              Enter your email, phone, or username and we'll send you a link to
              get back into your account.
            </p>

            <form className={styles.resetForm}>
              <input
                className={styles.input}
                type="text"
                placeholder="Email or Username"
                required
              />

              <Button
                className={styles.resetButton}
                type="submit"
              >
                Reset your password
              </Button>
            </form>

            <div className={styles.divider}>OR</div>

            <Link
              className={styles.createAccountLink}
              to="/register"
            >
              Create new account
            </Link>
          </div>

          <div className={styles.backToLogin}>
            <Link to="/login">Back to login</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
