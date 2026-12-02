import type { ErrorRequestHandler } from 'express';
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err.name === 'ValidationError') {
    const errors: Record<string, string> = {};
    for (const [field, value] of Object.entries(err.errors)) {
      errors[field] = (value as { message: string }).message;
    }
    res.status(400).json({ message: 'Validation failed', errors });
    return;
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    res.status(409).json({
      message: 'Already exists',
      errors: { [field]: `This ${field} is already taken` },
    });
    return;
  }
};
