import styles from './Messages.module.scss';
import ChatList from './ChatList/ChatList.tsx';
import ChatWindow from './ChatWindow/ChatWindow.tsx';
import nikitaAvatar from '../../assets/images/avatars/nikita.jpg';
import sashaAvatar from '../../assets/images/avatars/sasha.jpg';
import ITCareerHubAvatar from '../../assets/images/avatars/avatar.svg';
import { useState, useEffect } from 'react';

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

const twoWeeksAgo = Date.now() - 14 * 24 * 60 * 60 * 1000;

const initialChats: Chat[] = [
  {
    id: 1,
    username: 'nikita',
    avatar: nikitaAvatar,
    messages: [
      {
        id: 1,
        text: 'Hi! I’m interested in your Web Developer training program. Could you tell me more about the course structure and the technologies we will learn?',
        isOwn: false,
        createdAt: twoWeeksAgo,
      },
      {
        id: 2,
        text: 'Yes, absolutely! You’ll work on practical projects, collaborate with other students and learn how to use Git and GitHub in a professional workflow.',
        isOwn: true,
        createdAt: twoWeeksAgo,
      },
    ],
  },
  {
    id: 2,
    username: 'shasha',
    avatar: sashaAvatar,
    messages: [],
  },
];

export default function Messages() {
  const [chats, setChats] = useState<Chat[]>(() => {
    const savedChats = localStorage.getItem('ichgram-chats');

    if (savedChats) {
      return JSON.parse(savedChats) as Chat[];
    }

    return initialChats;
  });

  useEffect(() => {
    localStorage.setItem('ichgram-chats', JSON.stringify(chats));
  }, [chats]);

  const [activeChatId, setActiveChatId] = useState(initialChats[0].id);
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);

  const activeChat = chats.find((chat) => chat.id === activeChatId);

  const handleSendMessage = (text: string) => {
    const createdAt = Date.now();

    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === activeChatId
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                {
                  id: createdAt,
                  text,
                  isOwn: true,
                  createdAt,
                },
              ],
            }
          : chat,
      ),
    );
  };

  const handleEditMessage = (messageId: number, newText: string) => {
    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === activeChatId
          ? {
              ...chat,
              messages: chat.messages.map((message) =>
                message.id === messageId
                  ? { ...message, text: newText }
                  : message,
              ),
            }
          : chat,
      ),
    );
  };

  const handleDeleteMessage = (messageId: number) => {
    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === activeChatId
          ? {
              ...chat,
              messages: chat.messages.filter(
                (message) => message.id !== messageId,
              ),
            }
          : chat,
      ),
    );
  };

  return (
    <div
      className={`${styles.messages} ${
        isMobileChatOpen ? styles.mobileChatOpen : ''
      }`}
    >
      <ChatList
        chats={chats}
        activeChatId={activeChatId}
        onChatSelect={(chatId) => {
          setActiveChatId(chatId);
          setIsMobileChatOpen(true);
        }}
        className={isMobileChatOpen ? styles.hideOnMobile : ''}
      />

      {activeChat && (
        <ChatWindow
          username={activeChat.username}
          avatar={activeChat.avatar}
          ownAvatar={ITCareerHubAvatar}
          messages={activeChat.messages}
          onSendMessage={handleSendMessage}
          onDeleteMessage={handleDeleteMessage}
          onEditMessage={handleEditMessage}
          onBack={() => setIsMobileChatOpen(false)}
          className={isMobileChatOpen ? styles.showOnMobile : ''}
        />
      )}
    </div>
  );
}
