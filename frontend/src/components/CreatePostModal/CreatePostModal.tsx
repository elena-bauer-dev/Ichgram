import { useState } from 'react';
import type { ChangeEvent } from 'react';
import styles from './CreatePostModal.module.scss';
import upload from '../../assets/icons/navigation/uploadIcon.svg';

type CreatePostModalProps = {
  onClose: () => void;
};

export default function CreatePostModal({ onClose }: CreatePostModalProps) {
  const [image, setImage] = useState<string | null>(null);
  const [caption, setCaption] = useState('');

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }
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
          >
            
          </button>

          <button
            type="button"
            className={styles.headerShare}
            disabled={!image}
          >
            Share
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
              <div className={styles.avatar}>ICH</div>
              <span>skai_laba</span>
            </div>

            <textarea
              className={styles.captionInput}
              // placeholder="Write a caption..."
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              maxLength={2200}
            />

            <div className={styles.captionFooter}>
              <span>☺</span>
              <span>{caption.length}/2,200</span>
            </div>

            {/* <button
              type="button"
              className={styles.shareButton}
              disabled={!image}
            >
              Share
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
}
