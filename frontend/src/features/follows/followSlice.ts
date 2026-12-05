import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';

interface FollowState {
  followingIds: string[];
  loading: boolean;
  error: string | null;
}

interface FollowResponse {
  message: string;
}

const initialState: FollowState = {
  followingIds: [],
  loading: false,
  error: null,
};

export const fetchFollowing = createAsyncThunk<
  string[],
  void,
  { state: RootState; rejectValue: string }
>('follows/fetchFollowing', async (_, { getState, rejectWithValue }) => {
  try {
    const { token, user } = getState().auth;

    if (!token || !user?._id) {
      return rejectWithValue('Authentication required');
    }

    const response = await fetch(
      `http://localhost:5000/api/follows/${user._id}/following`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const data = await response.json();

    if (!response.ok) {
      return rejectWithValue(data.message || 'Failed to load following');
    }

    return data.following.map((item: { _id: string }) => item._id);
  } catch {
    return rejectWithValue('Server connection error');
  }
});

export const toggleFollow = createAsyncThunk<
  { userId: string; isFollowing: boolean },
  string,
  { state: RootState; rejectValue: string }
>('follows/toggleFollow', async (userId, { getState, rejectWithValue }) => {
  try {
    const { token } = getState().auth;
    const isFollowing = getState().follows.followingIds.includes(userId);

    if (!token) {
      return rejectWithValue('Authentication required');
    }

    const response = await fetch(
      `http://localhost:5000/api/follows/${userId}`,
      {
        method: isFollowing ? 'DELETE' : 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const data: FollowResponse = await response.json();

    if (!response.ok) {
      return rejectWithValue(data.message || 'Follow request failed');
    }

    return {
      userId,
      isFollowing: !isFollowing,
    };
  } catch {
    return rejectWithValue('Server connection error');
  }
});

const followsSlice = createSlice({
  name: 'follows',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFollowing.fulfilled, (state, action) => {
        state.followingIds = action.payload;
        state.loading = false;
      })
      .addCase(fetchFollowing.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFollowing.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load following';
      })
      .addCase(toggleFollow.fulfilled, (state, action) => {
        const { userId, isFollowing } = action.payload;

        if (isFollowing) {
          state.followingIds.push(userId);
        } else {
          state.followingIds = state.followingIds.filter((id) => id !== userId);
        }
      })
      .addCase(toggleFollow.rejected, (state, action) => {
        state.error = action.payload || 'Follow request failed';
      });
  },
});

export const selectFollowingIds = (state: RootState) =>
  state.follows.followingIds;

export default followsSlice.reducer;
