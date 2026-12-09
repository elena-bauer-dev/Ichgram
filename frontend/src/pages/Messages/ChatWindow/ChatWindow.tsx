import { useState } from 'react';
import { Link } from 'react-router-dom';
import EmojiPicker from 'emoji-picker-react';
import clsx from 'clsx';

import styles from './ChatWindow.module.scss';
import type { Message } from '../../../types/message';
import { SendIcon, SmileIcon } from '../../../components/UIcomponents/Icons/Icons';

type ChatWindowProps = {
  username: string;
  avatar: string;
  currentUserId: string;
  ownAvatar: string;
  messages: Message[];
  onSendMessage: (text: string) => void;
  onDeleteMessage: (messageId: string) => void;
  onBack: () => void;
  className?: string;
};

export default function ChatWindow({
  username,
  avatar,
  currentUserId,
  ownAvatar,
  messages,
  onSendMessage,
  onDeleteMessage,
  onBack,
  className,
}: ChatWindowProps) {
  const [messageText, setMessageText] = useState('');
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);

  const handleSendMessage = () => {
    const trimmedMessage = messageText.trim();

    if (!trimmedMessage) return;

    onSendMessage(trimmedMessage);
    setMessageText('');
    setIsEmojiPickerOpen(false);
  };

  return (
    <section className={clsx(styles.chatWindow, className)}>
      <header className={styles.chatHeader}>
        <button
          type="button"
          className={styles.backButton}
          onClick={onBack}
          aria-label="Back to chats"
        >
          ←
        </button>

        <div className={styles.userInfo}>
          <img
            src={avatar}
            alt={`${username} avatar`}
          />
          <span>{username}</span>
        </div>
      </header>

      <main className={styles.chatContent}>
        <div className={styles.chatProfile}>
          <img
            src={avatar}
            alt={username}
          />

          <h3>{username}</h3>
          <p>{username} · ICHgram</p>

          <Link
            to={`/profile/${username}`}
            className={styles.viewProfileButton}
          >
            View profile
          </Link>
        </div>

        <div className={styles.messages}>
          {messages.map((message) => {
            const isOwn = message.sender._id === currentUserId;

            return (
              <div
                key={message._id}
                className={isOwn ? styles.sentMessage : styles.receivedMessage}
              >
                {!isOwn && (
                  <img
                    src={avatar}
                    alt={username}
                  />
                )}

                <div className={styles.messageContent}>
                  <div className={styles.messageBubble}>{message.text}</div>

                  {isOwn && (
                    <div className={styles.messageActions}>
                      <button
                        type="button"
                        onClick={() => onDeleteMessage(message._id)}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>

                {isOwn && (
                  <img
                    className={styles.messageAvatar}
                    src={ownAvatar}
                    alt="ICHgram avatar"
                  />
                )}
              </div>
            );
          })}
        </div>
      </main>

      <div className={styles.chatInput}>
        {isEmojiPickerOpen && (
          <div className={styles.emojiPicker}>
            <EmojiPicker
              onEmojiClick={(emojiData) => {
                setMessageText((prev) => prev + emojiData.emoji);
              }}
              width={320}
              height={350}
              skinTonesDisabled
            />
          </div>
        )}

        <div className={styles.messageInputWrapper}>
          <button
            type="button"
            className={styles.emojiButton}
            aria-label="Open emoji picker"
            onClick={() => setIsEmojiPickerOpen((prev) => !prev)}
          >
            <SmileIcon size={24} />
          </button>

          <input
            type="text"
            placeholder="Write message"
            aria-label="Write message"
            value={messageText}
            onChange={(event) => setMessageText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                handleSendMessage();
              }
            }}
          />

          <button
            type="button"
            className={styles.sendButton}
            onClick={handleSendMessage}
            disabled={!messageText.trim()}
            aria-label="Send message"
          >
            <SendIcon size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
