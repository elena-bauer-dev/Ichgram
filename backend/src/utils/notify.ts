import Notification, {
  type NotificationType,
} from '../models/notificationModel.js';
import { sendToUser } from '../socket.js';

interface NotifyData {
  recipient: string;
  sender: string;
  type: NotificationType;
  post?: string;
  comment?: string;
}

export const notify = async (data: NotifyData): Promise<void> => {
  // Do not notify users about their own actions
  if (data.recipient === data.sender) return;

  // Create notification in MongoDB
  const notification = await Notification.create(data);

  // Populate sender and related post/comment
  const populatedNotification = await Notification.findById(notification._id)
    .populate('sender', 'username fullName avatar')
    .populate('post', 'media caption')
    .populate('comment', 'text');

  if (!populatedNotification) return;

  // Send notification to recipient via Socket.IO
  sendToUser(data.recipient, 'newNotification', populatedNotification);
};
