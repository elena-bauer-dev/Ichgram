import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  addIncomingNotification,
  type Notification,
} from '../features/notifications/notificationsSlice';
import { socket } from '../socket';

interface SocketInitializerProps {
  children: React.ReactNode;
}

export default function SocketInitializer({
  children,
}: SocketInitializerProps) {
  const dispatch = useAppDispatch();
  const { user, token } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (!user || !token) {
      socket.disconnect();
      return;
    }

    const handleNewNotification = (notification: Notification) => {
      dispatch(addIncomingNotification(notification));
    };

    socket.on('newNotification', handleNewNotification);
    socket.connect();

    return () => {
      socket.off('newNotification', handleNewNotification);
      socket.disconnect();
    };
  }, [user, token, dispatch]);

  return <>{children}</>;
}
