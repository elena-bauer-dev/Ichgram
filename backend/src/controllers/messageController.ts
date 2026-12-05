import type { Request, Response } from 'express';
import mongoose from 'mongoose';

import Message from '../models/messageModel.js';
import Conversation from '../models/conversationModel.js';
import User from '../models/userModel.js';
import { sendToUser } from '../socket.js';

// POST /api/messages/conversations/:userId
// Создание или получение переписки с пользователем
export const getOrCreateConversation = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const { userId } = req.params;

    if (
      typeof userId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(userId)
    ) {
      res.status(400).json({ message: 'Invalid user ID' });
      return;
    }

    if (userId === req.userId) {
      res.status(400).json({
        message: 'You cannot create a conversation with yourself',
      });
      return;
    }

    const targetUser = await User.findById(userId);

    if (!targetUser) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    const currentUserId = new mongoose.Types.ObjectId(req.userId);
    const targetUserId = new mongoose.Types.ObjectId(userId);

    let conversation = await Conversation.findOne({
      participants: {
        $all: [currentUserId, targetUserId],
        $size: 2,
      },
    }).populate('participants', 'username fullName avatar');

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [currentUserId, targetUserId],
      });

      await conversation.populate('participants', 'username fullName avatar');
    }

    res.status(200).json({ conversation });
  } catch (error) {
    console.error('Get or create conversation error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// GET /api/messages/conversations
// Получение списка переписок текущего пользователя
export const getConversations = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const conversations = await Conversation.find({
      participants: req.userId,
    })
      .populate('participants', 'username fullName avatar')
      .populate({
        path: 'lastMessage',
        populate: {
          path: 'sender',
          select: 'username fullName avatar',
        },
      })
      .sort({ updatedAt: -1 });

    res.status(200).json({
      conversations,
      count: conversations.length,
    });
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// GET /api/messages/:conversationId
// Получение истории сообщений
export const getMessages = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const { conversationId } = req.params;

    if (
      typeof conversationId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(conversationId)
    ) {
      res.status(400).json({ message: 'Invalid conversation ID' });
      return;
    }

    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: req.userId,
    });

    if (!conversation) {
      res.status(404).json({ message: 'Conversation not found' });
      return;
    }

    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 30, 1), 50);
    const skip = (page - 1) * limit;

    const [messages, total] = await Promise.all([
      Message.find({ conversation: conversationId })
        .populate('sender', 'username fullName')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Message.countDocuments({ conversation: conversationId }),
    ]);

    res.status(200).json({
      messages: messages.reverse(),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// POST /api/messages/:conversationId
// Отправка сообщения

export const sendMessage = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const { conversationId } = req.params;
    const { text } = req.body;

    if (
      typeof conversationId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(conversationId)
    ) {
      res.status(400).json({ message: 'Invalid conversation ID' });
      return;
    }

    if (typeof text !== 'string' || !text.trim()) {
      res.status(400).json({ message: 'Message text is required' });
      return;
    }

    if (text.trim().length > 5000) {
      res.status(400).json({
        message: 'Message cannot exceed 5000 characters',
      });
      return;
    }

    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: req.userId,
    });

    if (!conversation) {
      res.status(404).json({ message: 'Conversation not found' });
      return;
    }

    const message = await Message.create({
      conversation: conversation._id,
      sender: new mongoose.Types.ObjectId(req.userId),
      text: text.trim(),
    });

    conversation.lastMessage = message._id;
    await conversation.save();

    await message.populate('sender', 'username fullName');

    // Find the other participant
    const receiverId = conversation.participants.find(
      (participantId) => participantId.toString() !== req.userId,
    );

    // Notify the recipient in real time
    if (receiverId) {
      sendToUser(receiverId.toString(), 'newMessage', message);
    }

    res.status(201).json({
      message: 'Message sent successfully',
      data: message,
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// PATCH /api/messages/:conversationId/read
// Отметка входящих сообщений как прочитанных
export const markMessagesAsRead = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const { conversationId } = req.params;

    if (
      typeof conversationId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(conversationId)
    ) {
      res.status(400).json({ message: 'Invalid conversation ID' });
      return;
    }

    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: req.userId,
    });

    if (!conversation) {
      res.status(404).json({ message: 'Conversation not found' });
      return;
    }

    const result = await Message.updateMany(
      {
        conversation: conversationId,
        sender: { $ne: req.userId },
        isRead: false,
      },
      { isRead: true },
    );

    if (result.modifiedCount > 0) {
      const senderIds = await Message.distinct('sender', {
        conversation: conversationId,
        sender: { $ne: req.userId },
      });

      senderIds.forEach((senderId) => {
        sendToUser(senderId.toString(), 'messagesRead', {
          conversationId,
          readBy: req.userId,
        });
      });
    }

    res.status(200).json({
      message: 'Messages marked as read',
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    console.error('Mark messages as read error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// DELETE /api/messages/:messageId
// Удаление собственного сообщения
export const deleteMessage = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const { messageId } = req.params;

    if (
      typeof messageId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(messageId)
    ) {
      res.status(400).json({ message: 'Invalid message ID' });
      return;
    }

    const message = await Message.findOneAndDelete({
      _id: messageId,
      sender: req.userId,
    });

    if (!message) {
      res.status(404).json({
        message: 'Message not found or you are not the author',
      });
      return;
    }

    res.status(200).json({
      message: 'Message deleted successfully',
    });
  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
