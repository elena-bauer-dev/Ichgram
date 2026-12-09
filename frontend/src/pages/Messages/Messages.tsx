import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import styles from './Messages.module.scss';
import ChatList from './ChatList/ChatList';
import ChatWindow from './ChatWindow/ChatWindow';

import { getAvatar } from '../../utils/getAvatar';

import { useAppDispatch, useAppSelector } from '../../app/hooks';

import {
  fetchConversations,
  fetchMessages,
  sendMessage,
  deleteMessage,
  markMessagesAsRead,
} from '../../features/messages/messagesSlice';

export default function Messages() {
  const dispatch = useAppDispatch();

  const currentUser = useAppSelector((state) => state.auth.user);

  const conversations = useAppSelector((state) => state.messages.conversations);

  const messagesByConversation = useAppSelector(
    (state) => state.messages.messagesByConversation,
  );

  const [searchParams] = useSearchParams();
  const [activeChatId, setActiveChatId] = useState<string | null>(
    searchParams.get('chat'),
  );
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);

  // Automatically select the first conversation
  const activeChat =
    conversations.find((conversation) => conversation._id === activeChatId) ??
    conversations[0];

  const selectedConversationId = activeChat?._id ?? null;

  // Load conversations
  useEffect(() => {
    if (currentUser?._id) {
      dispatch(fetchConversations());
    }
  }, [dispatch, currentUser?._id]);

  // Load messages for the selected conversation
  useEffect(() => {
    if (selectedConversationId) {
      dispatch(fetchMessages({ conversationId: selectedConversationId }));
      dispatch(markMessagesAsRead(selectedConversationId));
    }
  }, [dispatch, selectedConversationId]);

  const participant = activeChat?.participants.find(
    (user) => user._id !== currentUser?._id,
  );

  const messages = selectedConversationId
    ? (messagesByConversation[selectedConversationId] ?? [])
    : [];

  const handleSendMessage = (text: string) => {
    if (!selectedConversationId) return;

    dispatch(
      sendMessage({
        conversationId: selectedConversationId,
        text,
      }),
    );
  };

  const handleDeleteMessage = (messageId: string) => {
    if (!selectedConversationId) return;

    dispatch(
      deleteMessage({
        conversationId: selectedConversationId,
        messageId,
      }),
    );
  };

  const handleChatSelect = (chatId: string) => {
    setActiveChatId(chatId);
    setIsMobileChatOpen(true);
  };

  if (!currentUser) {
    return null;
  }

  return (
    <div
      className={`${styles.messages} ${
        isMobileChatOpen ? styles.mobileChatOpen : ''
      }`}
    >
      <ChatList
        title={currentUser.username}
        chats={conversations}
        currentUserId={currentUser._id}
        activeChatId={selectedConversationId}
        onChatSelect={handleChatSelect}
        className={isMobileChatOpen ? styles.hideOnMobile : ''}
      />

      {activeChat && participant && (
        <ChatWindow
          username={participant.username}
          avatar={getAvatar(participant.avatar)}
          currentUserId={currentUser._id}
          ownAvatar={getAvatar(currentUser.avatar)}
          messages={messages}
          onSendMessage={handleSendMessage}
          onDeleteMessage={handleDeleteMessage}
          onBack={() => setIsMobileChatOpen(false)}
          className={isMobileChatOpen ? styles.showOnMobile : ''}
        />
      )}
    </div>
  );
}
