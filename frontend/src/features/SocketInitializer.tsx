import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  addIncomingNotification,
  type Notification,
} from '../features/notifications/notificationsSlice';
import {
  addIncomingMessage,
  updateMessagesRead,
} from '../features/messages/messagesSlice';
import type { Message } from '../types/message';
import { socket } from '../socket';

interface SocketInitializerProps {
  children: React.ReactNode;
}

export default function SocketInitializer({
  children,
}: SocketInitializerProps) {
  const dispatch = useAppDispatch();
  const userId = useAppSelector((state) => state.auth.user?._id);
  const token = useAppSelector((state) => state.auth.token);

  useEffect(() => {
    if (!userId || !token) {
      socket.disconnect();
      return;
    }

    const handleNewNotification = (notification: Notification) => {
      dispatch(addIncomingNotification(notification));
    };

    const handleNewMessage = (message: Message) => {
      dispatch(addIncomingMessage(message));
    };

    const handleMessagesRead = (data: {
      conversationId: string;
      readBy: string;
    }) => {
      dispatch(updateMessagesRead(data));
    };

    socket.on('newNotification', handleNewNotification);
    socket.on('newMessage', handleNewMessage);
    socket.on('messagesRead', handleMessagesRead);
    socket.connect();

    return () => {
      socket.off('newNotification', handleNewNotification);
      socket.off('newMessage', handleNewMessage);
      socket.off('messagesRead', handleMessagesRead);
      socket.disconnect();
    };
  }, [userId, token, dispatch]);

  return <>{children}</>;
}
