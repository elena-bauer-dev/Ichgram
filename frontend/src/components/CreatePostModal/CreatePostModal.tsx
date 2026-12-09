import { useState } from 'react';
import type { ChangeEvent } from 'react';
import styles from './CreatePostModal.module.scss';
import upload from '../../assets/icons/navigation/uploadIcon.svg';
import EmojiPicker, { type EmojiClickData } from 'emoji-picker-react';
import { SmileIcon } from '../UIcomponents/Icons/Icons';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { postAdded } from '../../features/posts/postsSlice';
import {
  fetchUserPosts,
  fetchUserProfile,
} from '../../features/users/usersSlice';
import { apiFetch } from '../../config/apiFetch';
import { getAvatar } from '../../utils/getAvatar';
import type { ApiPost } from '../../types/post';

type CreatePostModalProps = {
  onClose: () => void;
};

export default function CreatePostModal({ onClose }: CreatePostModalProps) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const openProfileId = useAppSelector((state) => state.users.profile?.user._id);

  const [file, setFile] = useState<File | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];

    if (selected) {
      setFile(selected);
      setImage(URL.createObjectURL(selected));
    }
  };

  const handleShare = async () => {
    if (!file || !user) return;

    const formData = new FormData();
    formData.append('image', file);
    formData.append('caption', caption.trim());

    setIsSharing(true);
    setError(null);

    try {
      const data = await apiFetch<{ post: ApiPost }>('/api/posts', {
        method: 'POST',
        body: formData,
      });

      dispatch(postAdded(data.post));

      if (openProfileId === user._id) {
        dispatch(fetchUserProfile(user.username));
        dispatch(fetchUserPosts(user.username));
      }

      onClose();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsSharing(false);
    }
  };

  const handleEmojiClick = (emojiData: EmojiClickData) => {
    setCaption((prev) => prev + emojiData.emoji);
    setShowEmojiPicker(false);
  };

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
    >
      <div
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <h2>Create new post</h2>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close modal"
          ></button>

          <button
            type="button"
            className={styles.headerShare}
            disabled={!file || isSharing}
            onClick={handleShare}
          >
            {isSharing ? 'Sharing...' : 'Share'}
          </button>
        </header>

        <div className={styles.modalContent}>
          <div className={styles.imageSection}>
            {image ? (
              <img
                src={image}
                alt="Post preview"
                className={styles.previewImage}
              />
            ) : (
              <div className={styles.uploadPlaceholder}>
                <label className={styles.uploadTrigger}>
                  <img
                    src={upload}
                    alt="Upload image"
                  />

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>
              </div>
            )}
          </div>

          <div className={styles.postDetails}>
            <div className={styles.userInfo}>
              <img
                className={styles.avatar}
                src={getAvatar(user?.avatar)}
                alt=""
              />
              <span>{user?.username}</span>
            </div>

            <textarea
              className={styles.captionInput}
              placeholder="Write a caption..."
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              maxLength={2200}
            />

            <div className={styles.captionFooter}>
              <div className={styles.emojiContainer}>
                <button
                  type="button"
                  className={styles.emojiButton}
                  onClick={() => setShowEmojiPicker((prev) => !prev)}
                  aria-label="Open emoji picker"
                >
                  <SmileIcon size={22} />
                </button>

                {showEmojiPicker && (
                  <div className={styles.emojiPicker}>
                    <EmojiPicker
                      onEmojiClick={handleEmojiClick}
                      width="100%"
                      height={260}
                      previewConfig={{ showPreview: false }}
                      skinTonesDisabled
                    />
                  </div>
                )}
              </div>

              <span>{caption.length}/2,200</span>
            </div>

            {error && <p className={styles.error}>{error}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
