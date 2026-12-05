import clsx from 'clsx';
import styles from './ChatList.module.scss';

export type ChatMessagePreview = {
  _id: string;
  text: string;
  createdAt: string;
};

export type Chat = {
  id: string;
  username: string;
  avatar: string;
  lastMessage: ChatMessagePreview | null;
};

type ChatListProps = {
  chats: Chat[];
  activeChatId: string | null;
  onChatSelect: (chatId: string) => void;
  className?: string;
};

export default function ChatList({
  chats,
  activeChatId,
  onChatSelect,
  className,
}: ChatListProps) {
  const formatMessageTime = (date: string) => {
    const timestamp = new Date(date).getTime();
    const currentTime = new Date().getTime();
    const diff = Math.max(0, currentTime - timestamp);

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    const weeks = Math.floor(days / 7);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hr ago`;
    if (days < 7) return `${days} days ago`;
    if (weeks < 5) return `${weeks} weeks ago`;

    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <aside className={clsx(styles.chatList, className)}>
      <h2 className={styles.title}>itcareerhub</h2>

      <ul className={styles.list}>
        {chats.map((chat) => {
          const preview = chat.lastMessage
            ? chat.lastMessage.text
            : 'No messages yet';

          const messageTime = chat.lastMessage
            ? formatMessageTime(chat.lastMessage.createdAt)
            : '';

          return (
            <li key={chat.id}>
              <button
                type="button"
                className={clsx(
                  styles.item,
                  chat.id === activeChatId && styles.active,
                )}
                onClick={() => onChatSelect(chat.id)}
              >
                <img
                  className={styles.avatar}
                  src={chat.avatar}
                  alt={`${chat.username} avatar`}
                />

                <span className={styles.info}>
                  <span className={styles.username}>{chat.username}</span>
                  <span className={styles.preview}>
                    {preview}
                    {messageTime && ` · ${messageTime}`}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
