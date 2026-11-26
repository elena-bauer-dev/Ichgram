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
  messages: Message[];
};

export default function ChatWindow({
  username,
  avatar,
  messages,
}: ChatWindowProps) {
  return (
    <section className={styles.chatWindow}>
      <header className={styles.chatHeader}>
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

          <button
            type="button"
            className={styles.viewProfileButton}
          >
            View profile
          </button>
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

              <div className={styles.messageBubble}>{message.text}</div>

              {message.isOwn && (
                <img
                  className={styles.messageAvatar}
                  src={message.avatar || avatar}
                  alt="Sender avatar"
                />
              )}
            </div>
          ))}
        </div>
      </main>
      <div className={styles.chatInput}>
        <input
          type="text"
          placeholder="Write message"
          aria-label="Write message"
        />
      </div>
    </section>
  );
}
