import { Schema, model, Types } from 'mongoose';

export type NotificationType = 'like' | 'comment' | 'follow' | 'reply';

export interface INotification {
  recipient: Types.ObjectId;
  sender: Types.ObjectId;
  type: NotificationType;
  post?: Types.ObjectId;
  comment?: Types.ObjectId;
  isRead: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    recipient: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    sender: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    type: {
      type: String,
      enum: ['like', 'comment', 'follow', 'reply'],
      required: true,
    },

    post: {
      type: Schema.Types.ObjectId,
      ref: 'Post',
    },

    comment: {
      type: Schema.Types.ObjectId,
      ref: 'Comment',
    },

    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

// Find notifications for a user
notificationSchema.index({
  recipient: 1,
  createdAt: -1,
});

// Find unread notifications
notificationSchema.index({
  recipient: 1,
  isRead: 1,
});

const Notification = model<INotification>('Notification', notificationSchema);

export default Notification;
