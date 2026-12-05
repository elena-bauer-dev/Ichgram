export interface MessageUser {
  _id: string;
  username: string;
  fullName: string;
  avatar?: string;
}

export interface Message {
  _id: string;
  conversation: string;
  sender: MessageUser;
  text: string;
  isRead: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface Conversation {
  _id: string;
  participants: MessageUser[];
  lastMessage: Message | null;
  createdAt: string;
  updatedAt: string;
}

export interface MessagesPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
