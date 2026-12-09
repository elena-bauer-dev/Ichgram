import clsx from 'clsx';
import styles from './ChatList.module.scss';
import type { Conversation } from '../../../types/message';
import { getAvatar } from '../../../utils/getAvatar';

type ChatListProps = {
  title: string;
  chats: Conversation[];
  currentUserId: string;
  activeChatId: string | null;
  onChatSelect: (chatId: string) => void;
  className?: string;
};

export default function ChatList({
  title,
  chats,
  currentUserId,
  activeChatId,
  onChatSelect,
  className,
}: ChatListProps) {
  const formatMessageTime = (date: string) => {
    return new Date(date).toLocaleDateString();
  };

  return (
    <aside className={clsx(styles.chatList, className)}>
      <h2 className={styles.title}>{title}</h2>

      <ul className={styles.list}>
        {chats.map((chat) => {
          const participant = chat.participants.find(
            (user) => user._id !== currentUserId,
          );

          if (!participant) return null;

          const preview = chat.lastMessage
            ? chat.lastMessage.text
            : 'No messages yet';

          const messageTime = chat.lastMessage
            ? formatMessageTime(chat.lastMessage.createdAt)
            : '';

          return (
            <li key={chat._id}>
              <button
                type="button"
                className={clsx(
                  styles.item,
                  chat._id === activeChatId && styles.active,
                )}
                onClick={() => onChatSelect(chat._id)}
              >
                <img
                  className={styles.avatar}
                  src={getAvatar(participant.avatar)}
                  alt={`${participant.username} avatar`}
                />

                <span className={styles.info}>
                  <span className={styles.username}>
                    {participant.username}
                  </span>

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
