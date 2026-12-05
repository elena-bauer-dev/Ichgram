import type { Post } from '../Profile/types';

// Post images
import post1 from '../../assets/images/another_posts/post1.png';
import post2 from '../../assets/images/another_posts/post2.png';
import post3 from '../../assets/images/another_posts/post3.png';
import post4 from '../../assets/images/another_posts/post4.png';
import post5 from '../../assets/images/another_posts/post5.png';
import post6 from '../../assets/images/another_posts/post6.png';

// Avatars
import coachAvatar from '../../assets/images/Avatars/coach.jpg';
import societyAvatar from '../../assets/images/Avatars/fsssociety.jpg';
import nikitaAvatar from '../../assets/images/avatars/nikita.jpg';
import avatarImage from '../../assets/images/avatars/avatar.svg';
import sashaAvatar from '../../assets/images/avatars/sasha.jpg';

// Profile type
export type ProfileData = {
  username: string;
  avatar: string;
  posts: Post[];
  followers: number;
  following: number;
  description: string;
  website?: string;
};

// Nikita posts
const nikitaPosts: Post[] = [
  {
    id: 1,
    image: post1,
    date: '2 weeks ago',
    likes: 124,
    caption:
      'Every great journey starts with a single step. 🚀 Recently, I decided to take my passion for technology to the next level. There is still a lot to learn, but every challenge brings me closer to my goals. #coding #developerjourney #IT',
    comments: [
      {
        id: 1,
        username: 'alex_dev',
        avatar: coachAvatar,
        text: 'Keep going! Every step counts. 💪',
        time: '2 days ago',
        likes: 3,
        isLiked: false,
      },
      {
        id: 2,
        username: 'maria.design',
        avatar: societyAvatar,
        text: 'Love this mindset! 🚀',
        time: '1 day ago',
        likes: 5,
        isLiked: false,
      },
    ],
  },
  {
    id: 2,
    image: post2,
    date: '2 weeks ago',
    likes: 98,
    caption:
      'Turning ideas into reality, one line of code at a time. 💻 Working on personal projects is one of the best ways to improve your skills and discover new possibilities. #webdevelopment #codinglife #programming',
    comments: [
      {
        id: 1,
        username: 'alex_dev',
        avatar: coachAvatar,
        text: 'What are you currently building?',
        time: '2 days ago',
        likes: 3,
        isLiked: false,
      },
      {
        id: 2,
        username: 'maria.design',
        avatar: societyAvatar,
        text: 'Looking forward to seeing the result!',
        time: '2 days ago',
        likes: 9,
        isLiked: false,
      },
    ],
  },
  {
    id: 3,
    image: post3,
    date: '2 weeks ago',
    likes: 156,
    caption:
      'Never stop learning. 📚 Technology is constantly evolving, and staying curious is the best way to keep growing as a developer. #learning #developer #tech',
    comments: [
      {
        id: 1,
        username: 'alex_dev',
        avatar: coachAvatar,
        text: 'Absolutely! Consistency is everything.',
        time: '2 days ago',
        likes: 3,
        isLiked: false,
      },
      {
        id: 2,
        username: 'maria.design',
        avatar: societyAvatar,
        text: 'Learning something new every day! ✨',
        time: '1 days ago',
        likes: 2,
        isLiked: false,
      },
    ],
  },
  {
    id: 4,
    image: post4,
    date: '2 weeks ago',
    likes: 87,
    caption:
      "A little inspiration for today's work. ☕ Good coffee, a clear mind, and a new coding challenge. What else does a developer need? #workspace #developerlife #motivation",
    comments: [
      {
        id: 1,
        username: 'alex_dev',
        avatar: coachAvatar,
        text: 'Coffee is definitely part of the workflow! ☕',
        time: '3 days ago',
        likes: 3,
        isLiked: false,
      },
      {
        id: 2,
        username: 'maria.design',
        avatar: societyAvatar,
        text: 'Such a cozy workspace!',
        time: '4 days ago',
        likes: 11,
        isLiked: false,
      },
    ],
  },
  {
    id: 5,
    image: post5,
    date: '2 weeks ago',
    likes: 203,
    caption:
      'Small progress is still progress. ✨ Every bug fixed, every feature completed, and every new concept understood is another step forward. #progress #codingjourney #growth',
    comments: [
      {
        id: 1,
        username: 'alex_dev',
        avatar: coachAvatar,
        text: 'That is the right attitude! 👏',
        time: '3 days ago',
        likes: 2,
        isLiked: false,
      },
      {
        id: 2,
        username: 'maria.design',
        avatar: societyAvatar,
        text: 'Celebrate every little win!',
        time: '2 days ago',
        likes: 4,
        isLiked: false,
      },
    ],
  },
  {
    id: 6,
    image: post6,
    date: '2 weeks ago',
    likes: 176,
    caption:
      'Great things happen when people share knowledge. 🤝 I believe that collaboration and exchanging ideas make us better developers. Keep building, keep sharing, and keep inspiring each other. #community #developers #teamwork',
    comments: [
      {
        id: 1,
        username: 'alex_dev',
        avatar: coachAvatar,
        text: 'Collaboration makes all the difference!',
        time: '2 days ago',
        likes: 3,
        isLiked: false,
      },
      {
        id: 2,
        username: 'maria.design',
        avatar: societyAvatar,
        text: 'Together we grow! ❤️',
        time: '5 days ago',
        likes: 7,
        isLiked: false,
      },
    ],
  },
];

const itcareerhubPosts: Post[] = [...nikitaPosts];

// Nikita profile
export const nikitaProfile: ProfileData = {
  username: 'nikita',
  avatar: nikitaAvatar,
  posts: nikitaPosts,
  followers: 0,
  following: 0,
  description: 'Developer | Always learning and building something new.',
  website: 'https://www.linkedin.com/',
};

export const itcareerhubProfile: ProfileData = {
  username: 'itcareerhub',
  avatar: avatarImage,
  posts: itcareerhubPosts,
  followers: 9993,
  following: 59,
  description:
    '• Гарантия помощи с трудоустройством в ведущие IT-компании\n• Выпускники зарабатывают от 45k евро',
};

// Sasha profile
export const sashaProfile: ProfileData = {
  username: 'sasha',
  avatar: sashaAvatar,
  posts: [],
  followers: 0,
  following: 0,
  description: '',
};

export const profiles: Record<string, ProfileData> = {
  itcareerhub: itcareerhubProfile,
  nikita: nikitaProfile,
  sasha: sashaProfile,
};
