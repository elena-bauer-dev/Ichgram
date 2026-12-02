import { Router } from 'express';

import {
  getOrCreateConversation,
  getConversations,
  getMessages,
  sendMessage,
  markMessagesAsRead,
  deleteMessage,
} from '../controllers/messageController.js';

import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/conversations', getConversations);
router.post('/conversations/:userId', getOrCreateConversation);

router.get('/:conversationId', getMessages);
router.post('/:conversationId', sendMessage);
router.patch('/:conversationId/read', markMessagesAsRead);
router.delete('/:messageId', deleteMessage);

export default router;
