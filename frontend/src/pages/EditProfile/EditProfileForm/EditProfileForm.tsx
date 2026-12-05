import { useState, type FormEvent } from 'react';
import styles from './EditProfileForm.module.scss';
import Button from '../../../components/UIcomponents/Button/Button';

export default function EditProfileForm() {
  const [username, setUsername] = useState('ichschool');
  const [website, setWebsite] = useState('https://bit.ly/3rpIlbh');
  const [about, setAbout] = useState(
    '• Гарантия помощи с трудоустройством в ведущие IT-компании\n• Выпускники зарабатывают от 45k евро\nБЕСПЛАТНАЯ',
  );

  const [isSaved, setIsSaved] = useState(false);

  const maxLength = 150;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    console.log({
      username,
      website,
      about,
    });
    setIsSaved(true);
  };

  const handleFieldChange = (
    setter: (value: string) => void,
    value: string,
  ) => {
    setter(value);
    setIsSaved(false);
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
          onChange={(event) =>
            handleFieldChange(setUsername, event.target.value)
          }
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
          onChange={(event) =>
            handleFieldChange(setWebsite, event.target.value)
          }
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
          onChange={(event) => handleFieldChange(setAbout, event.target.value)}
        />

        <span className={styles.characterCount}>
          {about.length} / {maxLength}
        </span>
      </div>

      <Button
        type="submit"
        className={styles.saveButton}
      >
        {isSaved ? 'Saved' : 'Save'}
      </Button>
    </form>
  );
}
