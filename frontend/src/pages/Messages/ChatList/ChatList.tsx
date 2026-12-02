import clsx from 'clsx';
import styles from './ChatList.module.scss';

type Message = {
  id: number;
  text: string;
  isOwn: boolean;
  avatar?: string;
  createdAt: number;
};

type Chat = {
  id: number;
  username: string;
  avatar: string;
  messages: Message[];
};

type ChatListProps = {
  chats: Chat[];
  activeChatId: number;
  onChatSelect: (chatId: number) => void;
};

export default function ChatList({
  chats,
  activeChatId,
  onChatSelect,
}: ChatListProps) {
  const formatMessageTime = (timestamp: number) => {
    const diff = Math.max(0, Date.now() - timestamp);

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
    <aside className={styles.chatList}>
      <h2 className={styles.title}>itcareerhub</h2>
      <ul className={styles.list}>
        {chats.map((chat) => {
          const lastMessage = chat.messages[chat.messages.length - 1];

          const preview = lastMessage
            ? lastMessage.isOwn
              ? 'You sent a message.'
              : `${chat.username} sent a message.`
            : 'No messages yet';

          const messageTime = lastMessage
            ? formatMessageTime(lastMessage.createdAt)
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
