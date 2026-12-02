import styles from './NotificationPanel.module.scss';

import NotificationItem from '../NotificationItem/NotificationItem';

import sashaAvatar from '../../../assets/images/avatars/sasha.jpg';
import autumnImage from '../../../assets/images/posts/autumn-trees.jpg';
import followIcon from '../../../assets/icons/interface/user-plus.svg';

type NotificationPanelProps = {
  onClose: () => void;
};

type Notification = {
  id: number;
  type: 'like' | 'comment' | 'follow';
  avatar: string;
  username: string;
  time: string;
  thumbnail?: string;
  icon?: string;
};

const notifications: Notification[] = [
  {
    id: 1,
    type: 'like',
    avatar: sashaAvatar,
    username: 'sasha',
    time: '2 days',
    thumbnail: autumnImage,
  },
  {
    id: 2,
    type: 'comment',
    avatar: sashaAvatar,
    username: 'sasha',
    time: '2 weeks',
    thumbnail: autumnImage,
  },
  {
    id: 3,
    type: 'follow',
    avatar: sashaAvatar,
    icon: followIcon,
    username: 'sasha',
    time: '2 days',
  },
];

export default function NotificationPanel({ onClose }: NotificationPanelProps) {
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
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
          />
        ))}
      </div>
    </section>
  );
}
