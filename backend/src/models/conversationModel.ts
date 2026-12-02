import { Schema, model, Types } from 'mongoose';

export interface IConversation {
  participants: Types.ObjectId[];
  lastMessage?: Types.ObjectId | null;
  createdAt?: Date;
  updatedAt?: Date;
}

const conversationSchema = new Schema<IConversation>(
  {
    participants: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: 'User',
        },
      ],
      required: true,
      validate: {
        validator: (participants: Types.ObjectId[]) =>
          participants.length >= 2 &&
          new Set(participants.map((id) => id.toString())).size ===
            participants.length,
        message: 'A conversation must have at least two unique participants',
      },
    },

    lastMessage: {
      type: Schema.Types.ObjectId,
      ref: 'Message',
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

conversationSchema.index({ participants: 1 });
conversationSchema.index({ updatedAt: -1 });

const Conversation = model<IConversation>('Conversation', conversationSchema);

export default Conversation;
