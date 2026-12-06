import type { Server as HttpServer } from 'node:http';
import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
let io: Server;

export const initSocket = (server: HttpServer): void => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL?.replace(/\/$/, ''),
    },
  });

  // Диагностика ошибок подключения Socket.IO
  io.engine.on('connection_error', (error) => {
    console.error('Socket.IO connection error:', {
      code: error.code,
      message: error.message,
      context: error.context,
    });
  });

  io.use((socket, next) => {
    try {
      const token =
        socket.handshake.auth.token ??
        socket.handshake.headers.authorization?.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_TOKEN as string) as {
        userId: string;
      };
      socket.data.userId = decoded.userId;
      next();
    } catch {
      next(new Error('Not authorized'));
    }
  });
  io.on('connection', (socket) => {
    socket.join(socket.data.userId);
  });
};
export const sendToUser = (
  userId: string,
  event: string,
  data: unknown,
): void => {
  io.to(userId).emit(event, data);
};
