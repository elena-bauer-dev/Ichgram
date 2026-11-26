import sashaAvatar from '../../assets/images/avatars/sasha.jpg';
import autumnImage from '../../assets/images/posts/autumn-trees.jpg';
import followIcon from '../../assets/icons/interface/user-plus.svg';

export type Notification = {
  id: number;
  type: 'like' | 'comment' | 'follow';
  avatar?: string;
  icon?: string;
  username: string;
  time: string;
  thumbnail?: string;
};

export const notifications: Notification[] = [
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
    time: '2 week',
    thumbnail: autumnImage,
  },
  {
    id: 3,
    type: 'follow',
    icon: followIcon,
    username: 'sasha',
    time: '2 days',
  },
];
