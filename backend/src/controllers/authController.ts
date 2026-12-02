import type { Request, Response } from 'express';
import User from '../models/userModel.js';
import { generateToken } from '../config/jwt.js';
// import { error } from 'node:console';
import bcrypt from 'bcryptjs';

export const register = async (req: Request, res: Response) => {
  const { email, fullName, username, password } = req.body;

  // Check existing users
  const errors: Record<string, string> = {};

  if (email && (await User.exists({ email: String(email).toLowerCase() }))) {
    errors.email = 'This email is already registered';
  }

  if (
    username &&
    (await User.exists({ username: String(username).toLowerCase() }))
  ) {
    errors.username = 'This username is already registered';
  }

  // Return validation errors
  if (Object.keys(errors).length > 0) {
    res.status(409).json({ message: 'User already exists', errors });
    return;
  }
  const user = await User.create({ email, fullName, username, password });

  const { password: _password, ...publicUser } = user.toObject();

  // Return response
  res.status(201).json({
    token: generateToken(user._id.toString()),
    user: publicUser,
  });
};

// ==========================================
// LOGIN
// ==========================================

export const login = async (req: Request, res: Response) => {
  const login = String(req.body?.login ?? '')
    .toLowerCase()
    .trim();
  const password = String(req.body?.password ?? '');

  // Find user by email or username
  const user = await User.findOne({
    $or: [{ email: login }, { username: login }],
  }).select('+password');

  // Check if user exists

  // Compare passwords
  const isPasswordValid = user
    ? await bcrypt.compare(password, user.password)
    : false;

  if (!user || !isPasswordValid) {
    res.status(401).json({
      message: 'Invalid username/email or password',
    });
    return;
  }

  const { password: _password, ...publicUser } = user.toObject();

  // Return response
  res.json({
    token: generateToken(user._id.toString()),
    user: publicUser,
  });
};
export const getMe = async (req: Request, res: Response) => {
  const user = await User.findById(req.userId);

  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }
  res.json({ user });
};
