import { Schema, model, Types } from 'mongoose';

export interface ILike {
  user: Types.ObjectId;
  post: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const likeSchema = new Schema<ILike>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    post: {
      type: Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// One user can like a post only once
likeSchema.index({ user: 1, post: 1 }, { unique: true });

// Quickly find likes for a post
likeSchema.index({ post: 1 });

// Quickly find posts liked by a user
likeSchema.index({ user: 1 });

const Like = model<ILike>('Like', likeSchema);

export default Like;
