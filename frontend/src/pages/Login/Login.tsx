import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import styles from './Login.module.scss';
import Phone from '../../assets/images/photos/phone.png';
import ICHGRAM from '../../assets/icons/decorative/ICHGRAM.png';
import Button from '../../components/UIcomponents/Button/Button';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { loginUser } from '../../features/auth/authSlice';

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { loading, error } = useAppSelector((state) => state.auth);

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      await dispatch(loginUser({ identifier, password })).unwrap();
      navigate('/');
    } catch {
      // Ошибка отображается через Redux state
    }
  };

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

          <form
            className={styles.loginForm}
            onSubmit={handleLogin}
          >
            <div className={styles.inputGroup}>
              <input
                className={styles.input}
                type="text"
                placeholder="Username or email"
                value={identifier}
                onChange={(event) => setIdentifier(event.target.value)}
                required
              />

              <input
                className={styles.input}
                type="password"
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            {error && <p className={styles.error}>{error}</p>}

            <Button
              className={styles.loginButton}
              type="submit"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Log in'}
            </Button>

            <div className={styles.divider}>OR</div>

            <div className={styles.forgotPassword}>
              <Link to="/reset">Forgot password?</Link>
            </div>
          </form>
        </div>

        <div className={styles.signupCard}>
          <span className={styles.signupText}>Don't have an account?</span>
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
