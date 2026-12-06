import styles from './NotificationPanel.module.scss';
import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { fetchNotifications } from '../../../features/notifications/notificationsSlice';

import NotificationItem from '../NotificationItem/NotificationItem';

type NotificationPanelProps = {
  onClose: () => void;
};

export default function NotificationPanel({ onClose }: NotificationPanelProps) {
  const dispatch = useAppDispatch();

  const { notifications, loading, error } = useAppSelector(
    (state) => state.notifications,
  );

  useEffect(() => {
    dispatch(fetchNotifications({ page: 1, limit: 20 }));
  }, [dispatch]);

  return (
    <section className={styles.panel}>
      <div className={styles.header}>
        <h2>Notifications</h2>

        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close notifications"
          type="button"
        >
          ×
        </button>
      </div>

      <div className={styles.content}>
        {loading ? (
          <p>Loading notifications...</p>
        ) : error ? (
          <p>{error}</p>
        ) : notifications.length === 0 ? (
          <p>No notifications yet.</p>
        ) : (
          notifications.map((notification) => (
            <NotificationItem
              key={notification._id}
              notification={notification}
            />
          ))
        )}
      </div>
    </section>
  );
}
