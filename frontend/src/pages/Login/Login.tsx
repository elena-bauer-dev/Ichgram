import styles from './Login.module.scss';
import Phone from '../../assets/images/photos/phone.png';
import ICHGRAM from '../../assets/icons/decorative/ICHGRAM.png';
import Button from '../../Button/Button';
import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.phoneSection}>
        <img
          src={Phone}
          alt="Phone"
        />
      </div>

      <div className={styles.loginPanel}>
        <div className={styles.loginCard}>
          <img
            className={styles.logo}
            src={ICHGRAM}
            alt="ICHGRAM"
          />

          <form className={styles.loginForm}>
            <div className={styles.inputGroup}>
              <input
                className={styles.input}
                type="text"
                placeholder="Username or email"
              />

              <input
                className={styles.input}
                type="password"
                placeholder="Password"
              />
            </div>

            <Button
              className={styles.loginButton}
              type="submit"
            >
              Log in
            </Button>

            <div className={styles.divider}>OR</div>

            <div className={styles.forgotPassword}>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>
          </form>
        </div>

        <div className={styles.signupCard}>
          <span>Don't have an account?</span>
          <Link
            className={styles.signUp}
            to="/register"
          >
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
