import jwt, { SignOptions } from 'jsonwebtoken';

export const generateToken = (userId: string): string => {
  const token = process.env.JWT_TOKEN;

  if (!token) {
    throw new Error('JWT_TOKEN is not defined in .env');
  }

  const options: SignOptions = {
    expiresIn: '7d',
  };

  return jwt.sign({ userId }, token, options);
};
