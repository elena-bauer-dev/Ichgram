import { Schema, model, Types } from 'mongoose';

export interface IFollow {
  follower: Types.ObjectId;
  following: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const followSchema = new Schema<IFollow>(
  {
    follower: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    following: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Prevent duplicate follow relationships
followSchema.index({ follower: 1, following: 1 }, { unique: true });

// Find all followers of a user
followSchema.index({ following: 1 });

// Find all users followed by a user
followSchema.index({ follower: 1 });

const Follow = model<IFollow>('Follow', followSchema);

export default Follow;
