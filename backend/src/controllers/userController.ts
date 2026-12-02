import type { Request, Response } from 'express';
import mongoose from 'mongoose';
import User from '../models/userModel.js';

// GET /api/users/me
// Get current authenticated user
export const getCurrentUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const user = await User.findById(req.userId).select('-password');

    if (!user) {
      res.status(404).json({
        message: 'User not found',
      });
      return;
    }

    res.status(200).json({
      user: {
        id: user._id,
        username: user.username,
        fullName: user.fullName,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    console.error('Get current user error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// GET /api/users/:id
// Get user profile by ID
export const getUserById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== 'string' || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        message: 'Invalid user ID',
      });
      return;
    }

    const user = await User.findById(id).select('username fullname createdAt');

    if (!user) {
      res.status(404).json({
        message: 'User not found',
      });
      return;
    }

    res.status(200).json({
      user: {
        id: user._id,
        username: user.username,
        fullName: user.fullName,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error('Get user error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// PATCH /api/users/me
// Update current authenticated user
export const updateCurrentUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { username, fullName, email } = req.body;

    const updates: {
      username?: string;
      fullName?: string;
      email?: string;
    } = {};

    if (username !== undefined) {
      updates.username = username.trim().toLowerCase();
    }

    if (fullName !== undefined) {
      updates.fullName = fullName.trim();
    }

    if (email !== undefined) {
      updates.email = email.trim().toLowerCase();
    }

    if (Object.keys(updates).length === 0) {
      res.status(400).json({
        message: 'No fields provided for update',
      });
      return;
    }

    const user = await User.findByIdAndUpdate(req.userId, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!user) {
      res.status(404).json({
        message: 'User not found',
      });
      return;
    }

    res.status(200).json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        username: user.username,
        fullName: user.fullName,
        email: user.email,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    if (error instanceof mongoose.Error && error.name === 'ValidationError') {
      res.status(400).json({
        message: 'Validation error',
      });
      return;
    }

    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000
    ) {
      res.status(409).json({
        message: 'Username or email already exists',
      });
      return;
    }

    console.error('Update user error:', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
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
