import { useState, type FormEvent } from 'react';
import styles from './EditProfileForm.module.scss';
import Button from '../../../components/UIcomponents/Button/Button';

export type ProfileFormValues = {
  username: string;
  website: string;
  about: string;
};

type EditProfileFormProps = {
  initialValues: ProfileFormValues;
  isSaving: boolean;
  error: string | null;
  onSave: (values: ProfileFormValues) => Promise<boolean>;
  hasAvatarChange: boolean;
};

export default function EditProfileForm({
  initialValues,
  isSaving,
  error,
  onSave,
  hasAvatarChange,
}: EditProfileFormProps) {
  const [username, setUsername] = useState(initialValues.username);
  const [website, setWebsite] = useState(initialValues.website);
  const [about, setAbout] = useState(initialValues.about);

  const [isSaved, setIsSaved] = useState(false);

  const maxLength = 150;

  const isChanged =
    hasAvatarChange ||
    username !== initialValues.username ||
    website !== initialValues.website ||
    about !== initialValues.about;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const ok = await onSave({
      username: username.trim(),
      website: website.trim(),
      about,
    });

    setIsSaved(ok);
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
          type="text"
          placeholder="https://example.com"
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

      {error && <p className={styles.error}>{error}</p>}

      <Button
        type="submit"
        className={styles.saveButton}
        disabled={isSaving || !isChanged || !username.trim()}
      >
        {isSaving ? 'Saving...' : isSaved && !isChanged ? 'Saved' : 'Save'}
      </Button>
    </form>
  );
}
