import { useState } from 'react';
import type { ChangeEvent } from 'react';
import styles from './CreatePostModal.module.scss';
import upload from '../../assets/icons/navigation/uploadIcon.svg';
import EmojiPicker, { type EmojiClickData } from 'emoji-picker-react';

type CreatePostModalProps = {
  onClose: () => void;
};

export default function CreatePostModal({ onClose }: CreatePostModalProps) {
  const [image, setImage] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setImage(URL.createObjectURL(file));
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
              <div className={styles.emojiContainer}>
                <button
                  type="button"
                  className={styles.emojiButton}
                  onClick={() => setShowEmojiPicker((prev) => !prev)}
                  aria-label="Open emoji picker"
                >
                  ☺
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
          </div>
        </div>
      </div>
    </div>
  );
}
