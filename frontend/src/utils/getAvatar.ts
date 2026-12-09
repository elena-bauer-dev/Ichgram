import defaultAvatar from '../assets/images/avatars/default-avatar.svg';

export const getAvatar = (avatar?: string | null) => avatar || defaultAvatar;
