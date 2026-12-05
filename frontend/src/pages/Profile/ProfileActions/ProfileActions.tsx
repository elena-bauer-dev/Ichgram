import styles from './ProfileActions.module.scss';

import { useNavigate } from 'react-router-dom';

export default function ProfileActions() {
  const navigate = useNavigate();

  const handleEditProfile = () => {
    navigate('/accounts/edit');
  };

  return (
    <div className={styles.profileActions}>
      <button
        className={styles.editButton}
        type="button"
        onClick={handleEditProfile}
      >
        Edit profile
      </button>
    </div>
  );
}
