import { API_URL as BASE_API_URL } from '../../config/api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import type {
  Conversation,
  Message,
  MessagesPagination,
} from '../../types/message';

const API_URL = `${BASE_API_URL}/api/messages`;

interface MessagesState {
  conversations: Conversation[];
  messagesByConversation: Record<string, Message[]>;
  pagination: Record<string, MessagesPagination>;
  loading: boolean;
  sending: boolean;
  error: string | null;
}

const initialState: MessagesState = {
  conversations: [],
  messagesByConversation: {},
  pagination: {},
  loading: false,
  sending: false,
  error: null,
};

interface FetchMessagesArgs {
  conversationId: string;
  page?: number;
  limit?: number;
}

interface FetchMessagesResponse {
  conversationId: string;
  messages: Message[];
  pagination: MessagesPagination;
}

interface SendMessageArgs {
  conversationId: string;
  text: string;
}

interface ApiError {
  message?: string;
}

const getAuthHeaders = (token: string) => ({
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json',
});

// Load conversations
export const fetchConversations = createAsyncThunk<
  Conversation[],
  void,
  { state: RootState; rejectValue: string }
>('messages/fetchConversations', async (_, { getState, rejectWithValue }) => {
  try {
    const token = getState().auth.token;

    if (!token) {
      return rejectWithValue('Authentication required');
    }

    const response = await fetch(`${API_URL}/conversations`, {
      headers: getAuthHeaders(token),
    });

    const data = (await response.json()) as {
      conversations?: Conversation[];
      message?: string;
    };

    if (!response.ok) {
      return rejectWithValue(data.message || 'Failed to load conversations');
    }

    return data.conversations ?? [];
  } catch {
    return rejectWithValue('Server connection error');
  }
});

// Load messages for a conversation
export const fetchMessages = createAsyncThunk<
  FetchMessagesResponse,
  FetchMessagesArgs,
  { state: RootState; rejectValue: string }
>(
  'messages/fetchMessages',
  async (
    { conversationId, page = 1, limit = 30 },
    { getState, rejectWithValue },
  ) => {
    try {
      const token = getState().auth.token;

      if (!token) {
        return rejectWithValue('Authentication required');
      }

      const response = await fetch(
        `${API_URL}/${conversationId}?page=${page}&limit=${limit}`,
        {
          headers: getAuthHeaders(token),
        },
      );

      const data = (await response.json()) as {
        messages?: Message[];
        pagination?: MessagesPagination;
        message?: string;
      };

      if (!response.ok) {
        return rejectWithValue(data.message || 'Failed to load messages');
      }

      return {
        conversationId,
        messages: data.messages ?? [],
        pagination: data.pagination as MessagesPagination,
      };
    } catch {
      return rejectWithValue('Server connection error');
    }
  },
);

// Send a message
export const sendMessage = createAsyncThunk<
  Message,
  SendMessageArgs,
  { state: RootState; rejectValue: string }
>(
  'messages/sendMessage',
  async ({ conversationId, text }, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;

      if (!token) {
        return rejectWithValue('Authentication required');
      }

      const response = await fetch(`${API_URL}/${conversationId}`, {
        method: 'POST',
        headers: getAuthHeaders(token),
        body: JSON.stringify({ text }),
      });

      const data = (await response.json()) as {
        data?: Message;
        message?: string;
      };

      if (!response.ok) {
        return rejectWithValue(data.message || 'Failed to send message');
      }

      if (!data.data) {
        return rejectWithValue('Invalid server response');
      }

      return data.data;
    } catch {
      return rejectWithValue('Server connection error');
    }
  },
);

// Mark incoming messages as read
export const markMessagesAsRead = createAsyncThunk<
  { conversationId: string; modifiedCount: number; readerId?: string },
  string,
  { state: RootState; rejectValue: string }
>(
  'messages/markMessagesAsRead',
  async (conversationId, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;

      if (!token) {
        return rejectWithValue('Authentication required');
      }

      const response = await fetch(`${API_URL}/${conversationId}/read`, {
        method: 'PATCH',
        headers: getAuthHeaders(token),
      });

      const data = (await response.json()) as {
        modifiedCount?: number;
        message?: string;
      };

      if (!response.ok) {
        return rejectWithValue(data.message || 'Failed to mark messages read');
      }

      return {
        conversationId,
        modifiedCount: data.modifiedCount ?? 0,
        readerId: getState().auth.user?._id,
      };
    } catch {
      return rejectWithValue('Server connection error');
    }
  },
);

// Delete own message
export const deleteMessage = createAsyncThunk<
  { conversationId: string; messageId: string },
  { conversationId: string; messageId: string },
  { state: RootState; rejectValue: string }
>(
  'messages/deleteMessage',
  async ({ conversationId, messageId }, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;

      if (!token) {
        return rejectWithValue('Authentication required');
      }

      const response = await fetch(`${API_URL}/${messageId}`, {
        method: 'DELETE',
        headers: getAuthHeaders(token),
      });

      const data = (await response.json()) as ApiError;

      if (!response.ok) {
        return rejectWithValue(data.message || 'Failed to delete message');
      }

      return { conversationId, messageId };
    } catch {
      return rejectWithValue('Server connection error');
    }
  },
);

const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    // Add a message received through Socket.IO
    addIncomingMessage: (state, action: { payload: Message }) => {
      const message = action.payload;
      const conversationId = message.conversation;

      const messages = state.messagesByConversation[conversationId] ?? [];

      const alreadyExists = messages.some((item) => item._id === message._id);

      if (!alreadyExists) {
        state.messagesByConversation[conversationId] = [...messages, message];
      }

      const conversation = state.conversations.find(
        (item) => item._id === conversationId,
      );

      if (conversation) {
        conversation.lastMessage = message;
        conversation.updatedAt = message.createdAt;
      }

      state.conversations.sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      );
    },

    // Update read status through Socket.IO
    updateMessagesRead: (
      state,
      action: {
        payload: { conversationId: string; readBy: string };
      },
    ) => {
      const { conversationId, readBy } = action.payload;
      const messages = state.messagesByConversation[conversationId];

      if (!messages) return;

      messages.forEach((message) => {
        if (message.sender._id !== readBy) {
          message.isRead = true;
        }
      });
    },

    clearMessages: (state) => {
      state.conversations = [];
      state.messagesByConversation = {};
      state.pagination = {};
      state.loading = false;
      state.sending = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchConversations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchConversations.fulfilled, (state, action) => {
        state.loading = false;
        state.conversations = action.payload;
      })
      .addCase(fetchConversations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load conversations';
      })

      .addCase(fetchMessages.fulfilled, (state, action) => {
        const { conversationId, messages, pagination } = action.payload;
        state.messagesByConversation[conversationId] = messages;
        state.pagination[conversationId] = pagination;
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.error = action.payload || 'Failed to load messages';
      })

      .addCase(sendMessage.pending, (state) => {
        state.sending = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.sending = false;

        const message = action.payload;
        const conversationId = message.conversation;
        const messages = state.messagesByConversation[conversationId] ?? [];

        if (!messages.some((item) => item._id === message._id)) {
          state.messagesByConversation[conversationId] = [...messages, message];
        }

        const conversation = state.conversations.find(
          (item) => item._id === conversationId,
        );

        if (conversation) {
          conversation.lastMessage = message;
          conversation.updatedAt = message.createdAt;
        }

        state.conversations.sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        );
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.sending = false;
        state.error = action.payload || 'Failed to send message';
      })

      .addCase(markMessagesAsRead.fulfilled, (state, action) => {
        const { conversationId, readerId } = action.payload;
        const messages = state.messagesByConversation[conversationId];

        if (!messages || !readerId) return;

        messages.forEach((message) => {
          if (message.sender._id !== readerId) {
            message.isRead = true;
          }
        });
      })
      .addCase(markMessagesAsRead.rejected, (state, action) => {
        state.error = action.payload || 'Failed to mark messages as read';
      })

      .addCase(deleteMessage.fulfilled, (state, action) => {
        const { conversationId, messageId } = action.payload;

        state.messagesByConversation[conversationId] =
          state.messagesByConversation[conversationId]?.filter(
            (message) => message._id !== messageId,
          ) ?? [];
      })
      .addCase(deleteMessage.rejected, (state, action) => {
        state.error = action.payload || 'Failed to delete message';
      });
  },
});

export const { addIncomingMessage, updateMessagesRead, clearMessages } =
  messagesSlice.actions;

export const selectConversations = (state: RootState) =>
  state.messages.conversations;

export const selectMessagesByConversation = (
  state: RootState,
  conversationId: string,
) => state.messages.messagesByConversation[conversationId] ?? [];

export const selectMessagesLoading = (state: RootState) =>
  state.messages.loading;

export const selectMessagesSending = (state: RootState) =>
  state.messages.sending;

export const selectMessagesError = (state: RootState) => state.messages.error;

export default messagesSlice.reducer;
