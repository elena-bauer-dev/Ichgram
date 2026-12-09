import { API_URL } from '../../config/api';
import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import type { ApiPost } from '../../types/post';

interface PostsState {
  posts: ApiPost[];
  nextCursor: string | null;
  loading: boolean;
  error: string | null;
}

interface FeedResponse {
  posts: ApiPost[];
  nextCursor: string | null;
}

const initialState: PostsState = {
  posts: [],
  nextCursor: null,
  loading: false,
  error: null,
};

export const fetchFeed = createAsyncThunk<
  FeedResponse,
  void,
  { state: RootState; rejectValue: string }
>('posts/fetchFeed', async (_, { getState, rejectWithValue }) => {
  try {
    const token = getState().auth.token;

    if (!token) {
      return rejectWithValue('Authentication required');
    }

    const response = await fetch(`${API_URL}/api/posts`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return rejectWithValue(data.message || 'Failed to load posts');
    }

    return data as FeedResponse;
  } catch {
    return rejectWithValue('Server connection error');
  }
});

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    postAdded: (state, action: PayloadAction<ApiPost>) => {
      state.posts.unshift(action.payload);
    },
    postUpdated: (state, action: PayloadAction<ApiPost>) => {
      const index = state.posts.findIndex((p) => p._id === action.payload._id);
      if (index !== -1) state.posts[index] = action.payload;
    },
    postRemoved: (state, action: PayloadAction<string>) => {
      state.posts = state.posts.filter((p) => p._id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeed.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeed.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload.posts;
        state.nextCursor = action.payload.nextCursor;
      })
      .addCase(fetchFeed.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load posts';
      });
  },
});

export const selectPosts = (state: RootState) => state.posts.posts;
export const selectPostsLoading = (state: RootState) => state.posts.loading;

export const { postAdded, postUpdated, postRemoved } = postsSlice.actions;

export default postsSlice.reducer;
