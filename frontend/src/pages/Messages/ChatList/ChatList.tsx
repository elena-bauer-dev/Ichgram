import clsx from 'clsx';
import styles from './ChatList.module.scss';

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
  return (
    <aside className={styles.chatList}>
      <h2 className={styles.title}>itcareerhub</h2>
      <ul className={styles.list}>
        {chats.map((chat) => {
          const lastMessage = chat.messages[chat.messages.length - 1];
          const preview = lastMessage?.isOwn
            ? 'You sent a message.'
            : `${chat.username} sent a message.`;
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
                    {preview} · {chat.lastMessageTime}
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
