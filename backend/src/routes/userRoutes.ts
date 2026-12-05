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

router.patch('/me', upload.single('avatar'), updateMe);
router.delete('/me', deleteCurrentUser);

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
