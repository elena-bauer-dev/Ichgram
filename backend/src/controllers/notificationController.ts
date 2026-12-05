import type { Request, Response } from 'express';
import mongoose from 'mongoose';

import Notification from '../models/notificationModel.js';

// GET /api/notifications
// Получение уведомлений текущего пользователя
export const getNotifications = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 50);
    const skip = (page - 1) * limit;

    const [notifications, total, unreadCount] = await Promise.all([
      Notification.find({ recipient: req.userId })
        .populate('sender', 'username fullName avatar')
        .populate('post', 'media caption')
        .populate('comment', 'text')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Notification.countDocuments({ recipient: req.userId }),

      Notification.countDocuments({
        recipient: req.userId,
        isRead: false,
      }),
    ]);

    res.status(200).json({
      notifications,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      unreadCount,
    });
  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// GET /api/notifications/unread-count
// Получение количества непрочитанных уведомлений
export const getUnreadCount = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const unreadCount = await Notification.countDocuments({
      recipient: req.userId,
      isRead: false,
    });

    res.status(200).json({ unreadCount });
  } catch (error) {
    console.error('Get unread count error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// PATCH /api/notifications/:notificationId/read
// Отметка одного уведомления как прочитанного
export const markAsRead = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const { notificationId } = req.params;

    if (
      typeof notificationId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(notificationId)
    ) {
      res.status(400).json({ message: 'Invalid notification ID' });
      return;
    }

    const notification = await Notification.findOneAndUpdate(
      {
        _id: notificationId,
        recipient: req.userId,
      },
      { isRead: true },
      { new: true },
    );

    if (!notification) {
      res.status(404).json({ message: 'Notification not found' });
      return;
    }

    res.status(200).json({
      message: 'Notification marked as read',
      notification,
    });
  } catch (error) {
    console.error('Mark notification as read error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// PATCH /api/notifications/read-all
// Отметка всех уведомлений как прочитанных
export const markAllAsRead = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    await Notification.updateMany(
      {
        recipient: req.userId,
        isRead: false,
      },
      { isRead: true },
    );

    res.status(200).json({
      message: 'All notifications marked as read',
    });
  } catch (error) {
    console.error('Mark all notifications as read error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteNotification = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const { notificationId } = req.params;

    if (
      typeof notificationId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(notificationId)
    ) {
      res.status(400).json({ message: 'Invalid notification ID' });
      return;
    }

    const notification = await Notification.findOneAndDelete({
      _id: notificationId,
      recipient: req.userId,
    });

    if (!notification) {
      res.status(404).json({ message: 'Notification not found' });
      return;
    }

    res.status(200).json({
      message: 'Notification deleted successfully',
    });
  } catch (error) {
    console.error('Delete notification error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
