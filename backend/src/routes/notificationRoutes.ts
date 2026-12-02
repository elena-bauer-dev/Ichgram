import { Router } from 'express';

import {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} from '../controllers/notificationController.js';

import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/', getNotifications);
router.get('/unread-count', getUnreadCount);

router.patch('/read-all', markAllAsRead);
router.patch('/:notificationId/read', markAsRead);

router.delete('/:notificationId', deleteNotification);

export default router;
