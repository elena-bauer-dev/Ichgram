import styles from './NotificationItem.module.scss';

import type { Notification } from '../../../features/notifications/notificationsSlice';

import followIcon from '../../../assets/icons/interface/user-plus.svg';

type NotificationItemProps = {
  notification: Notification;
};

const formatTimeAgo = (date: string): string => {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);

  if (!Number.isFinite(seconds) || seconds < 0) return '';

  const formatter = new Intl.RelativeTimeFormat('en', {
    numeric: 'auto',
  });

  if (seconds < 60) return formatter.format(-seconds, 'second');

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return formatter.format(-minutes, 'minute');

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return formatter.format(-hours, 'hour');

  const days = Math.floor(hours / 24);
  if (days < 7) return formatter.format(-days, 'day');

  const weeks = Math.floor(days / 7);
  if (weeks < 5) return formatter.format(-weeks, 'week');

  const months = Math.floor(days / 30);
  if (months < 12) return formatter.format(-months, 'month');

  const years = Math.floor(days / 365);
  return formatter.format(-years, 'year');
};

export default function NotificationItem({
  notification,
}: NotificationItemProps) {
  const getMessage = () => {
    switch (notification.type) {
      case 'like':
        return 'liked your photo.';

      case 'comment':
        return 'commented on your photo.';

      case 'follow':
        return 'started following you.';

      case 'reply':
        return 'replied to your comment.';

      default:
        return '';
    }
  };

  const avatar = notification.sender.avatar;
  const thumbnail = notification.post?.media?.[0]?.url;

  return (
    <div className={styles.notificationItem}>
      {avatar ? (
        <img
          className={styles.avatar}
          src={avatar}
          alt={`${notification.sender.username} avatar`}
        />
      ) : (
        <div className={styles.avatarPlaceholder} />
      )}

      <div className={styles.notificationContent}>
        <p className={styles.message}>
          <strong>{notification.sender.username}</strong> {getMessage()}
        </p>

        <span className={styles.time}>
          {formatTimeAgo(notification.createdAt)}
        </span>
      </div>

      {notification.type === 'follow' ? (
        <img
          className={styles.actionIcon}
          src={followIcon}
          alt="New follower"
        />
      ) : (
        thumbnail && (
          <img
            className={styles.thumbnail}
            src={thumbnail}
            alt="Post preview"
          />
        )
      )}
    </div>
  );
}
