import type { Request, Response } from 'express';
import mongoose from 'mongoose';

import Notification from '../models/notificationModel.js';
import { notify } from '../utils/notify.js';

import Follow from '../models/followModel.js';
import User from '../models/userModel.js';

// POST /api/follows/:userId
// Follow a user
export const followUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({
        message: 'Authentication required',
      });
      return;
    }

    const targetUserId = req.params.userId;

    if (
      typeof targetUserId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(targetUserId)
    ) {
      res.status(400).json({
        message: 'Invalid user ID',
      });
      return;
    }

    if (req.userId === targetUserId) {
      res.status(400).json({
        message: 'You cannot follow yourself',
      });
      return;
    }

    const targetUser = await User.findById(targetUserId);

    if (!targetUser) {
      res.status(404).json({
        message: 'User not found',
      });
      return;
    }

    const existingFollow = await Follow.findOne({
      follower: req.userId,
      following: targetUserId,
    });

    if (existingFollow) {
      res.status(409).json({
        message: 'You are already following this user',
      });
      return;
    }

    const follow = await Follow.create({
      follower: req.userId,
      following: targetUserId,
    });
    await notify({
      recipient: targetUserId,
      sender: req.userId,
      type: 'follow',
    });

    res.status(201).json({
      message: 'User followed successfully',
      follow,
    });
  } catch (error) {
    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000
    ) {
      res.status(409).json({
        message: 'You are already following this user',
      });
      return;
    }

    console.error('Follow user error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// DELETE /api/follows/:userId
// Unfollow a user
export const unfollowUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({
        message: 'Authentication required',
      });
      return;
    }

    const targetUserId = req.params.userId;

    if (
      typeof targetUserId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(targetUserId)
    ) {
      res.status(400).json({
        message: 'Invalid user ID',
      });
      return;
    }

    const follow = await Follow.findOneAndDelete({
      follower: req.userId,
      following: targetUserId,
    });

    if (!follow) {
      res.status(404).json({
        message: 'Follow relationship not found',
      });
      return;
    }

    await Notification.deleteOne({
      sender: req.userId,
      recipient: targetUserId,
      type: 'follow',
    });

    res.status(200).json({
      message: 'User unfollowed successfully',
    });
  } catch (error) {
    console.error('Unfollow user error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// GET /api/follows/:userId/followers
// Get users who follow the specified user
export const getFollowers = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.params.userId;

    if (
      typeof userId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(userId)
    ) {
      res.status(400).json({
        message: 'Invalid user ID',
      });
      return;
    }

    const user = await User.findById(userId);

    if (!user) {
      res.status(404).json({
        message: 'User not found',
      });
      return;
    }

    const follows = await Follow.find({
      following: userId,
    })
      .populate('follower', 'username fullName avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      totalFollowers: follows.length,
      followers: follows.map((follow) => follow.follower),
    });
  } catch (error) {
    console.error('Get followers error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// GET /api/follows/:userId/following
// Get users followed by the specified user
export const getFollowing = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.params.userId;

    if (
      typeof userId !== 'string' ||
      !mongoose.Types.ObjectId.isValid(userId)
    ) {
      res.status(400).json({
        message: 'Invalid user ID',
      });
      return;
    }

    const user = await User.findById(userId);

    if (!user) {
      res.status(404).json({
        message: 'User not found',
      });
      return;
    }

    const follows = await Follow.find({
      follower: userId,
    })
      .populate('following', 'username fullName avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      totalFollowing: follows.length,
      following: follows.map((follow) => follow.following),
    });
  } catch (error) {
    console.error('Get following error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};
