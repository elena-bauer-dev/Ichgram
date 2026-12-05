import type { Request, Response } from 'express';
import User from '../models/userModel.js';
import Post from '../models/postModel.js';
import Follow from '../models/followModel.js';
import { saveImage } from '../utils/saveImage.js';

// GET /api/users/:username
export const getProfile = async (req: Request, res: Response) => {
  const user = await User.findOne({
    username: String(req.params.username).toLowerCase(),
  }).select('-email');

  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  const [postsCount, followersCount, followingCount, isFollowing] =
    await Promise.all([
      Post.countDocuments({ author: user._id }),
      Follow.countDocuments({ following: user._id }),
      Follow.countDocuments({ follower: user._id }),
      Follow.exists({ follower: req.userId, following: user._id }),
    ]);
  res.json({
    user,
    postsCount,
    followersCount,
    followingCount,
    isFollowing: Boolean(isFollowing),
  });
};

export const getUserPosts = async (req: Request, res: Response) => {
  const user = await User.findOne({
    username: String(req.params.username).toLowerCase(),
  });

  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }
  const posts = await Post.find({ author: user._id })
    .sort({ createdAt: -1 })
    .select('media createdAt');

    res.json({ posts });
};

export const updateMe = async (req: Request, res: Response) => {
  const user = await User.findById(req.userId);

  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }
  const { fullName, username, bio, website } = req.body;
  if (fullName !== undefined) user.fullName = String(fullName);
  if (username !== undefined) user.username = String(username);
  if (bio !== undefined) user.bio = String(bio);
  if (website !== undefined) user.website = String(website);

  if (req.file) {
    user.avatar = await saveImage(req.file.buffer, 320);
  }
  await user.save();
  res.json({ user });
};

// DELETE /api/users/me
// Delete current authenticated user
export const deleteCurrentUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const user = await User.findByIdAndDelete(req.userId);

    if (!user) {
      res.status(404).json({
        message: 'User not found',
      });
      return;
    }

    res.status(200).json({
      message: 'Account deleted successfully',
    });
  } catch (error) {
    console.error('Delete user error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};
