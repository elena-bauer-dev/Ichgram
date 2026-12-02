import { Schema, model, Types } from 'mongoose';

export interface IComment {
  author: Types.ObjectId;
  post: Types.ObjectId;
  text: string;
  parentComment?: Types.ObjectId | null;
  createdAt?: Date;
  updatedAt?: Date;
}

const commentSchema = new Schema<IComment>(
  {
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    post: {
      type: Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },

    text: {
      type: String,
      required: [true, 'Comment text is required'],
      trim: true,
      maxlength: [1000, 'Comment cannot exceed 1000 characters'],
    },

    parentComment: {
      type: Schema.Types.ObjectId,
      ref: 'Comment',
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Find comments belonging to a post
commentSchema.index({ post: 1, createdAt: -1 });

// Find comments written by a user
commentSchema.index({ author: 1 });

// Find replies to a comment
commentSchema.index({ parentComment: 1 });

const Comment = model<IComment>('Comment', commentSchema);

export default Comment;
