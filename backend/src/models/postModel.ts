import { Schema, model, Types } from 'mongoose';

export interface IMedia {
  url: string;
  type: 'image' | 'video';
}

export interface IPost {
  author: Types.ObjectId;
  media: IMedia[];
  caption?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const postSchema = new Schema<IPost>(
  {
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    media: [
      {
        url: {
          type: String,
          required: true,
        },

        type: {
          type: String,
          enum: ['image', 'video'],
          required: true,
        },
      },
    ],

    caption: {
      type: String,
      trim: true,
      maxlength: 2200,
    },
  },
  {
    timestamps: true,
  },
);

postSchema.index({ createdAt: -1 });

const Post = model<IPost>('Post', postSchema);

export default Post;
