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
