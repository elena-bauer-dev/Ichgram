import styles from './Register.module.scss';
import ICHGRAM from '../../assets/icons/decorative/ICHGRAM.png';
import Button from '../../Button/Button';
import { Link } from 'react-router-dom';

export default function Register() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.registerCard}>
        <img
          className={styles.logo}
          src={ICHGRAM}
          alt="ICHGRAM"
        />

        <p className={styles.registerSubtitle}>
          Sign up to see photos and videos from your friends.
        </p>

        <form className={styles.registerForm}>
          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              type="email"
              placeholder="Email"
              required
            />

            <input
              className={styles.input}
              type="text"
              placeholder="Full Name"
              required
            />

            <input
              className={styles.input}
              type="text"
              placeholder="Username"
              required
            />

            <input
              className={styles.input}
              type="password"
              placeholder="Password"
              required
            />
          </div>

          <p className={styles.infoText}>
            People who use our service may have uploaded your contact
            information to Instagram.
            <a href="#">Learn More</a>
          </p>

          <p className={styles.termsText}>
            By signing up, you agree to our
            <a href="#"> Terms</a>,<a href="#"> Privacy Policy</a> and
            <a href="#"> Cookies Policy</a>.
          </p>

          <Button
            className={styles.registerButton}
            type="submit"
          >
            Sign up
          </Button>
        </form>
      </div>

      <div className={styles.loginPrompt}>
        <span>Have an account?</span>{' '}
        <Link
          className={styles.loginLink}
          to="/login"
        >
          Log in
        </Link>
      </div>
    </div>
  );
}
