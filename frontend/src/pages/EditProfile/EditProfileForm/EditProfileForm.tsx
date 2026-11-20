import { useState } from 'react';
import styles from './EditProfileForm.module.scss';
import Button from '../../../Button/Button';

export default function EditProfileForm() {
  const [username, setUsername] = useState('ichschool');

  const [website, setWebsite] = useState('https://bit.ly/3rpIlbh');

  const [about, setAbout] = useState(
    '• Гарантия помощи с трудоустройством в ведущие IT-компании\n• Выпускники зарабатывают от 45k евро\nБЕСПЛАТНАЯ',
  );

  const maxLength = 150;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    console.log({
      username,
      website,
      about,
    });
  };

  return (
    <form
      className={styles.editProfileForm}
      onSubmit={handleSubmit}
    >
      <div className={styles.formGroup}>
        <label
          className={styles.formLabel}
          htmlFor="username"
        >
          Username
        </label>

        <input
          className={styles.usernameInput}
          id="username"
          type="text"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
      </div>

      <div className={styles.formGroup}>
        <label
          className={styles.formLabel}
          htmlFor="website"
        >
          Website
        </label>

        <input
          className={styles.websiteInput}
          id="website"
          type="url"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div className={styles.formGroup}>
        <label
          className={styles.formLabel}
          htmlFor="about"
        >
          About
        </label>

        <textarea
          className={styles.aboutTextarea}
          id="about"
          value={about}
          maxLength={maxLength}
          onChange={(event) => setAbout(event.target.value)}
        />

        <span className={styles.characterCount}>
          {about.length} / {maxLength}
        </span>
      </div>

      <Button
        type="submit"
        className={styles.saveButton}
      >
        Save
      </Button>
    </form>
  );
}
