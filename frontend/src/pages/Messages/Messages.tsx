import styles from './Messages.module.scss';
import ChatList from './ChatList/ChatList.tsx';
import ChatWindow from './ChatWindow/ChatWindow.tsx';
import nikitaAvatar from '../../assets/images/avatars/nikita.jpg';
import sashaAvatar from '../../assets/images/avatars/sasha.jpg';
import ITCareerHubAvatar from '../../assets/images/avatars/avatar.svg';
import { useState } from 'react';

const initialChats: Chat[] = [
  {
    id: 1,
    username: 'nikita',
    avatar: nikitaAvatar,
    lastMessageTime: '2 week',
    messages: [
      {
        id: 1,
        text: 'Hi! I’m interested in your Web Developer training program. Could you tell me more about the course structure and the technologies we will learn?',
        isOwn: false,
      },
      {
        id: 2,
        text: 'Yes, absolutely! You’ll work on practical projects, collaborate with other students and learn how to use Git and GitHub in a professional workflow.',
        isOwn: true,
      },
    ],
  },
  {
    id: 2,
    username: 'shasha',
    avatar: sashaAvatar,
    lastMessageTime: '2 week',
    messages: [{ id: 1, text: 'saftext', isOwn: true }],
  },
  {
    id: 3,
    username: 'ITCareerHub',
    avatar: ITCareerHubAvatar,
    lastMessageTime: '2 week',
    messages: [
      // {
      //   id: 1,
      //   text: 'Yes, absolutely! You’ll work on practical projects, collaborate with other students and learn how to use Git and GitHub in a professional workflow.',
      //   isOwn: true,
      // },
    ],
  },
];

export default function Messages() {
  const [chats, setChats] = useState(initialChats);
  const [activeChatId, setActiveChatId] = useState(initialChats[0].id);

  const activeChat = chats.find((chat) => chat.id === activeChatId);
  return (
    <div className={styles.messages}>
      <ChatList
        chats={chats}
        activeChatId={activeChatId}
      />

      {activeChat && (
        <ChatWindow
          username={activeChat.username}
          avatar={activeChat.avatar}
          messages={activeChat.messages}
        />
      )}
    </div>
  );
}
