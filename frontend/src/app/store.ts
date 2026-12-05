import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import followsReducer from '../features/follows/followSlice';
import postsReducer from '../features/posts/postsSlice';
import messagesReducer from '../features/messages/messagesSlice';
import notificationsReducer from '../features/notifications/notificationsSlice';
import usersReducer from '../features/users/usersSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    follows: followsReducer,
    posts: postsReducer,
    messages: messagesReducer,
    notifications: notificationsReducer,
    users: usersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
