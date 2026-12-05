import sharp from 'sharp';
import crypto from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs/promises';

const UPLOAD_DIR = path.resolve('uploads');

// C:\...\backend/uploads

export const saveImage = async (
  buffer: Buffer,
  maxSize = 1080,
): Promise<string> => {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const fileName = `${crypto.randomUUID()}.webp`;

  await sharp(buffer)
    .rotate()
    .resize(maxSize, maxSize, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(UPLOAD_DIR, fileName));

  return `/uploads/${fileName}`;
};
export const deleteImage = async (url: string): Promise<void> => {
  if (!url.startsWith('/uploads/')) return;
  await fs.rm(path.join(UPLOAD_DIR, path.basename(url)), {
    force: true,
  });
};
