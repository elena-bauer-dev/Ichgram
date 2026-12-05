import { useEffect } from 'react';
import { useAppSelector } from '../app/hooks';
import { socket } from '../socket';

interface SocketInitializerProps {
  children: React.ReactNode;
}

export default function SocketInitializer({
  children,
}: SocketInitializerProps) {
  const { user, token } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (!user || !token) {
      socket.disconnect();
      return;
    }

    socket.connect();

    return () => {
      socket.disconnect();
    };
  }, [user, token]);

  return <>{children}</>;
}
