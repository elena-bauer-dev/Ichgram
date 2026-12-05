import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { registerUser } from '../../features/auth/authSlice';
import { useState } from 'react';
import styles from './Register.module.scss';
import ICHGRAM from '../../assets/icons/decorative/ICHGRAM.png';
import Button from '../../components/UIcomponents/Button/Button';

type FormErrors = {
  email?: string;
  fullName?: string;
  username?: string;
  password?: string;
};

export default function Register() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { loading, error } = useAppSelector((state) => state.auth);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const email = String(formData.get('email') || '').trim();
    const fullName = String(formData.get('fullName') || '').trim();
    const username = String(formData.get('username') || '').trim();
    const password = String(formData.get('password') || '');

    const newErrors: FormErrors = {};

    if (!email) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!fullName) {
      newErrors.fullName = 'Full Name is required.';
    } else if (fullName.length < 2) {
      newErrors.fullName = 'Full Name must contain at least 2 characters.';
    }

    if (!username) {
      newErrors.username = 'Username is required.';
    } else if (!/^[a-zA-Z0-9._]{3,20}$/.test(username)) {
      newErrors.username =
        'Username must contain 3–20 characters (letters, numbers, . or _).';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 8) {
      newErrors.password = 'Password must contain at least 8 characters.';
    } else if (!/(?=.*[A-Za-z])(?=.*\d)/.test(password)) {
      newErrors.password = 'Password must contain letters and numbers.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      await dispatch(
        registerUser({
          email,
          fullName,
          username,
          password,
        }),
      ).unwrap();

      navigate('/');
    } catch {
      // Ошибка регистрации хранится в Redux
    }
  };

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

        <form
          className={styles.registerForm}
          onSubmit={handleSubmit}
          noValidate
        >
          <div className={styles.inputGroup}>
            <div className={styles.field}>
              <input
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                type="email"
                name="email"
                placeholder="Email"
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <span className={styles.errorMessage}>{errors.email}</span>
              )}
            </div>

            <div className={styles.field}>
              <input
                className={`${styles.input} ${errors.fullName ? styles.inputError : ''}`}
                type="text"
                name="fullName"
                placeholder="Full Name"
                aria-invalid={!!errors.fullName}
              />
              {errors.fullName && (
                <span className={styles.errorMessage}>{errors.fullName}</span>
              )}
            </div>

            <div className={styles.field}>
              <input
                className={`${styles.input} ${errors.username ? styles.inputError : ''}`}
                type="text"
                name="username"
                placeholder="Username"
                aria-invalid={!!errors.username}
              />
              {errors.username && (
                <span className={styles.errorMessage}>{errors.username}</span>
              )}
            </div>
            <div className={styles.field}>
              <input
                className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                type="password"
                name="password"
                placeholder="Password"
                aria-invalid={!!errors.password}
              />
              {errors.password && (
                <span className={styles.errorMessage}>{errors.password}</span>
              )}
            </div>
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

          {error && <p className={styles.errorMessage}>{error}</p>}
          <Button
            className={styles.registerButton}
            type="submit"
            disabled={loading}
          >
            {loading ? 'Signing up...' : 'Sign up'}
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
