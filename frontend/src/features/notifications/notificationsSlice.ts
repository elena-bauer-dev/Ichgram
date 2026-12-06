import { API_URL as BASE_API_URL } from '../../config/api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const API_URL = `${BASE_API_URL}/api/notifications`;

export type NotificationType = 'like' | 'comment' | 'follow' | 'reply';

export interface NotificationUser {
  _id: string;
  username: string;
  fullName: string;
  avatar?: string;
}

export interface NotificationPost {
  _id: string;
  media: {
    url: string;
    type: 'image' | 'video';
  }[];
  caption?: string;
}

export interface NotificationComment {
  _id: string;
  text: string;
}

export interface Notification {
  _id: string;
  sender: NotificationUser;
  type: NotificationType;
  post?: NotificationPost;
  comment?: NotificationComment;
  isRead: boolean;
  createdAt: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface NotificationsState {
  notifications: Notification[];
  pagination: Pagination | null;
  unreadCount: number;
  loading: boolean;
  error: string | null;
}

const initialState: NotificationsState = {
  notifications: [],
  pagination: null,
  unreadCount: 0,
  loading: false,
  error: null,
};

const getHeaders = () => {
  const token = localStorage.getItem('token');

  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

// Fetch notifications
export const fetchNotifications = createAsyncThunk(
  'notifications/fetchNotifications',
  async (
    { page = 1, limit = 20 }: { page?: number; limit?: number } = {},
    { rejectWithValue },
  ) => {
    try {
      const response = await fetch(`${API_URL}?page=${page}&limit=${limit}`, {
        headers: getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || 'Failed to fetch notifications');
      }

      return data as {
        notifications: Notification[];
        pagination: Pagination;
        unreadCount: number;
      };
    } catch {
      return rejectWithValue('Network error');
    }
  },
);

// Fetch unread count
export const fetchUnreadCount = createAsyncThunk(
  'notifications/fetchUnreadCount',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/unread-count`, {
        headers: getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || 'Failed to fetch unread count');
      }

      return data.unreadCount as number;
    } catch {
      return rejectWithValue('Network error');
    }
  },
);

// Mark one notification as read
export const markNotificationAsRead = createAsyncThunk(
  'notifications/markAsRead',
  async (notificationId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/${notificationId}/read`, {
        method: 'PATCH',
        headers: getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(
          data.message || 'Failed to mark notification as read',
        );
      }

      return data.notification as Notification;
    } catch {
      return rejectWithValue('Network error');
    }
  },
);

// Mark all notifications as read
export const markAllNotificationsAsRead = createAsyncThunk(
  'notifications/markAllAsRead',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/read-all`, {
        method: 'PATCH',
        headers: getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || 'Failed to mark all as read');
      }

      return true;
    } catch {
      return rejectWithValue('Network error');
    }
  },
);

// Delete notification
export const deleteNotification = createAsyncThunk(
  'notifications/deleteNotification',
  async (notificationId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/${notificationId}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || 'Failed to delete notification');
      }

      return notificationId;
    } catch {
      return rejectWithValue('Network error');
    }
  },
);

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    clearNotifications: (state) => {
      state.notifications = [];
      state.pagination = null;
      state.unreadCount = 0;
      state.error = null;
    },

    addIncomingNotification: (state, action: { payload: Notification }) => {
      const exists = state.notifications.some(
        (item) => item._id === action.payload._id,
      );

      if (exists) return;

      state.notifications.unshift(action.payload);
      state.unreadCount += 1;

      if (state.pagination) {
        state.pagination.total += 1;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.notifications =
          action.meta.arg?.page && action.meta.arg.page > 1
            ? [...state.notifications, ...action.payload.notifications]
            : action.payload.notifications;
        state.pagination = action.payload.pagination;
        state.unreadCount = action.payload.unreadCount;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) || 'Failed to fetch notifications';
      })
      .addCase(fetchUnreadCount.fulfilled, (state, action) => {
        state.unreadCount = action.payload;
      })
      .addCase(markNotificationAsRead.fulfilled, (state, action) => {
        const notification = state.notifications.find(
          (item) => item._id === action.payload._id,
        );

        if (notification && !notification.isRead) {
          notification.isRead = true;
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }
      })
      .addCase(markAllNotificationsAsRead.fulfilled, (state) => {
        state.notifications.forEach((notification) => {
          notification.isRead = true;
        });
        state.unreadCount = 0;
      })
      .addCase(deleteNotification.fulfilled, (state, action) => {
        const notification = state.notifications.find(
          (item) => item._id === action.payload,
        );

        if (notification && !notification.isRead) {
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }

        state.notifications = state.notifications.filter(
          (item) => item._id !== action.payload,
        );
      });
  },
});

export const { clearNotifications, addIncomingNotification } =
  notificationsSlice.actions;

export default notificationsSlice.reducer;
