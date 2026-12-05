import Notification, {
  type NotificationType,
} from '../models/notificationModel.js';

interface NotifyData {
  recipient: string;
  sender: string;
  type: NotificationType;
  post?: string;
  comment?: string;
}

export const notify = async (data: NotifyData): Promise<void> => {
  if (data.recipient === data.sender) return;
  await Notification.create(data);
};
