export type Comment = {
  id: number;
  username: string;
  avatar: string;
  text: string;
  time: string;
  likes: number;
  isLiked: boolean;
};

export type Post = {
  id: number;
  username: string;
  avatar: string;
  postTime: string;
  image: string;
  likes: number;
  isLiked: boolean;
  caption: string;
  comments: Comment[];
};

export type InteractablePost = {
  id: number;
  likes: number;
  comments: Comment[];
};

export type PostAuthor = {
  _id: string;
  username: string;
  fullName: string;
  avatar: string;
};

export type ApiPost = {
  _id: string;
  author: PostAuthor;
  media: {
    url: string;
    type: 'image' | 'video';
  }[];
  caption?: string;
  createdAt: string;
  updatedAt: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
};

export type ApiComment = {
  _id: string;
  author: PostAuthor;
  text: string;
  createdAt: string;
};
