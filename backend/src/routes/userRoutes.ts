import { Router } from 'express';
import { upload } from '../middlewares/uploadMiddleware.js';
import {
  getProfile,
  getUserPosts,
  updateMe,
  deleteCurrentUser,
} from '../controllers/userController.js';

import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

// Protected routes
router.patch('/me', authMiddleware, upload.single('avatar'), updateMe);
router.delete('/me', authMiddleware, deleteCurrentUser);
// router.patch('/me', upload.single('avatar'), updateMe);
// router.delete('/me', deleteCurrentUser);

// Public routes
router.get('/:username', getProfile);
router.get('/:username/posts', getUserPosts);

export default router;

// http://localhost:5000/api/users/elena.bauer
// {
//   postsCount: 0
// }

// http://localhost:5000/api/users/elena - 404

// PATCH - http://localhost:5000/api/users/me

// http://localhost:5000/uploads/....webp
