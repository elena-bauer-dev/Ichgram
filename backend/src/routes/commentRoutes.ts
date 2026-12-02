import { Router } from 'express';

import {
  createComment,
  getPostComments,
  getCommentReplies,
  deleteComment,
} from '../controllers/commentController.js';

import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.post('/:postId', createComment);

router.get('/:postId', getPostComments);

router.get('/:commentId/replies', getCommentReplies);

router.delete('/:commentId', deleteComment);

export default router;
