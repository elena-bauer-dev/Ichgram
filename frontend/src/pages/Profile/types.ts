export type Comment = {
  id: number;
  username: string;
  avatar: string;
  text: string;
  time: string;
  likes: number;
};

export type Post = {
  id: number;
  image: string;
  caption: string;
  date: string;
  likes: number;
  comments: Comment[];
};
