import { Router } from 'express';

import {
  getCurrentUser,
  getUserById,
  updateCurrentUser,
  deleteCurrentUser,
} from '../controllers/userController.js';

import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/me', getCurrentUser);
router.patch('/me', updateCurrentUser);
router.delete('/me', deleteCurrentUser);

router.get('/:id', getUserById);

export default router;
