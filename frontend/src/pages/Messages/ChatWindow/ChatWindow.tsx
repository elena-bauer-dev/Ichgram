import { useState } from 'react';
import { Link } from 'react-router-dom';
import EmojiPicker from 'emoji-picker-react';
import clsx from 'clsx';

import styles from './ChatWindow.module.scss';

type Message = {
  id: number;
  text: string;
  isOwn: boolean;
  avatar?: string;
};

type ChatWindowProps = {
  username: string;
  avatar: string;
  ownAvatar: string;
  messages: Message[];
  onSendMessage: (text: string) => void;
  onDeleteMessage: (messageId: number) => void;
  onEditMessage: (messageId: number, newText: string) => void;
  onBack: () => void;
  className?: string;
};

export default function ChatWindow({
  username,
  avatar,
  ownAvatar,
  messages,
  onSendMessage,
  onDeleteMessage,
  onEditMessage,
  onBack,
  className,
}: ChatWindowProps) {
  const [messageText, setMessageText] = useState('');
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);
  const [editingMessageId, setEditingMessageId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');

  const handleStartEdit = (message: Message) => {
    setEditingMessageId(message.id);
    setEditingText(message.text);
  };
  const handleSaveEdit = () => {
    const trimmedText = editingText.trim();

    if (!trimmedText || editingMessageId === null) return;

    onEditMessage(editingMessageId, trimmedText);

    setEditingMessageId(null);
    setEditingText('');
  };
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
            to="/profile/nikita"
            className={styles.viewProfileButton}
          >
            View profile
          </Link>
        </div>

        <div className={styles.messages}>
          {messages.map((message) => (
            <div
              key={message.id}
              className={
                message.isOwn ? styles.sentMessage : styles.receivedMessage
              }
            >
              {!message.isOwn && (
                <img
                  src={avatar}
                  alt={username}
                />
              )}

              <div className={styles.messageContent}>
                {editingMessageId === message.id ? (
                  <div className={styles.editMessage}>
                    <input
                      value={editingText}
                      onChange={(event) => setEditingText(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                          event.preventDefault();
                          handleSaveEdit();
                        }
                      }}
                    />

                    <button
                      type="button"
                      onClick={handleSaveEdit}
                    >
                      Save
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingMessageId(null);
                        setEditingText('');
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className={styles.messageBubble}>{message.text}</div>
                )}

                {message.isOwn && editingMessageId !== message.id && (
                  <div className={styles.messageActions}>
                    <button
                      type="button"
                      onClick={() => handleStartEdit(message)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteMessage(message.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
              {message.isOwn && (
                <img
                  className={styles.messageAvatar}
                  src={ownAvatar}
                  alt="ICHgram avatar"
                />
              )}
            </div>
          ))}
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
            😊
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
        </div>
      </div>
    </section>
  );
}
