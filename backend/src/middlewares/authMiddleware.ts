import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

import User from '../models/userModel.js';

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Authentication required',
      });
    }

    const token = authHeader.split(' ')[1];

    const JWT_TOKEN = process.env.JWT_TOKEN;

    if (!JWT_TOKEN) {
      return res.status(500).json({
        message: 'JWT configuration error',
      });
    }

    const decoded = jwt.verify(token, JWT_TOKEN);

    if (
      typeof decoded !== 'object' ||
      decoded === null ||
      typeof decoded.userId !== 'string'
    ) {
      return res.status(401).json({
        message: 'Invalid token',
      });
    }

    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({
        message: 'User not found',
      });
    }

    req.userId = user._id.toString();

    next();
  } catch (error) {
    if (
      error instanceof jwt.TokenExpiredError ||
      error instanceof jwt.JsonWebTokenError
    ) {
      return res.status(401).json({
        message: 'Invalid or expired token',
      });
    }

    console.error('Authentication error:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export default authMiddleware;
