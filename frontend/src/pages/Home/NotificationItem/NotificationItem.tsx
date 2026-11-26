import styles from './NotificationItem.module.scss';

import type { Notification } from '../notificationsData';

type NotificationItemProps = {
  notification: Notification;
};

export default function NotificationItem({
  notification,
}: NotificationItemProps) {
  const getMessage = () => {
    switch (notification.type) {
      case 'like':
        return 'liked your photo.';

      case 'comment':
        return 'commented your photo.';

      case 'follow':
        return 'started following you.';

      default:
        return '';
    }
  };
  return (
    <div className={styles.notificationItem}>
      <img
        className={styles.avatar}
        src={notification.avatar}
        alt={`${notification.username} avatar`}
      />

      <div className={styles.notificationContent}>
        <p className={styles.message}>
          <strong>{notification.username}</strong> {getMessage()}
        </p>

        <span className={styles.time}>{notification.time}</span>
      </div>

      {notification.type === 'follow' ? (
        <img
          className={styles.actionIcon}
          src={notification.icon}
          alt=""
        />
      ) : (
        notification.thumbnail && (
          <img
            className={styles.thumbnail}
            src={notification.thumbnail}
            alt=""
          />
        )
      )}
    </div>
  );
}
