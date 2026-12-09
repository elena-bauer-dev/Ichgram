import styles from './EditProfile.module.scss';

import EditProfileHeader from './EditProfileHeader/EditProfileHeader';
import EditProfileCard from './EditProfileCard/EditProfileCard';
import EditProfileForm, {
  type ProfileFormValues,
} from './EditProfileForm/EditProfileForm';

import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { updateUserProfile } from '../../features/users/usersSlice';
import { getAvatar } from '../../utils/getAvatar';

export default function EditProfile() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  if (!user) return null;

  const handleImageChange = (file: File) => {
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSave = async (values: ProfileFormValues) => {
    setIsSaving(true);
    setError(null);

    try {
      await dispatch(
        updateUserProfile({
          username: values.username,
          website: values.website,
          bio: values.about,
          avatar: avatarFile ?? undefined,
        }),
      ).unwrap();

      setAvatarFile(null);
      return true;
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Failed to update profile');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={styles.editProfile}>
      <div className={styles.editProfileContent}>
        <EditProfileHeader />

        <EditProfileCard
          image={avatarPreview ?? getAvatar(user.avatar)}
          username={user.username}
          bio={user.bio}
          onImageChange={handleImageChange}
        />

        <EditProfileForm
          key={user._id}
          initialValues={{
            username: user.username,
            website: user.website ?? '',
            about: (user.bio ?? '').replace(/\r\n/g, '\n'),
          }}
          isSaving={isSaving}
          error={error}
          onSave={handleSave}
          hasAvatarChange={Boolean(avatarFile)}
        />
      </div>
    </div>
  );
}
