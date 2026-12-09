import { API_URL as BASE_API_URL } from '../../config/api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';

const API_URL = `${BASE_API_URL}/api/users`;

interface UserProfile {
  _id: string;
  username: string;
  fullName: string;
  bio?: string;
  avatar?: string;
  website?: string;
}

interface UserPostMedia {
  url: string;
  type: 'image' | 'video';
}

interface UserPost {
  _id: string;
  media: UserPostMedia[];
  createdAt: string;
}

interface UserProfileResponse {
  user: UserProfile;
  postsCount: number;
  followersCount: number;
  followingCount: number;
  isFollowing: boolean;
}

interface UsersState {
  profile: UserProfileResponse | null;
  posts: UserPost[];
  loading: boolean;
  updating: boolean;
  error: string | null;
}

interface UpdateProfileData {
  fullName?: string;
  username?: string;
  bio?: string;
  website?: string;
  avatar?: File;
}

const initialState: UsersState = {
  profile: null,
  posts: [],
  loading: false,
  updating: false,
  error: null,
};

const getAuthHeaders = (token: string) => ({
  Authorization: `Bearer ${token}`,
});

// Fetch user profile
export const fetchUserProfile = createAsyncThunk<
  UserProfileResponse,
  string,
  { state: RootState; rejectValue: string }
>('users/fetchUserProfile', async (username, { getState, rejectWithValue }) => {
  try {
    const token = getState().auth.token;

    if (!token) {
      return rejectWithValue('Authentication required');
    }

    const response = await fetch(`${API_URL}/${encodeURIComponent(username)}`, {
      headers: getAuthHeaders(token),
    });

    const data = await response.json();

    if (!response.ok) {
      return rejectWithValue(data.message || 'Failed to load profile');
    }

    return data as UserProfileResponse;
  } catch {
    return rejectWithValue('Server connection error');
  }
});

// Fetch user posts
export const fetchUserPosts = createAsyncThunk<
  UserPost[],
  string,
  { state: RootState; rejectValue: string }
>('users/fetchUserPosts', async (username, { getState, rejectWithValue }) => {
  try {
    const token = getState().auth.token;

    if (!token) {
      return rejectWithValue('Authentication required');
    }

    const response = await fetch(
      `${API_URL}/${encodeURIComponent(username)}/posts`,
      {
        headers: getAuthHeaders(token),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      return rejectWithValue(data.message || 'Failed to load user posts');
    }

    return data.posts as UserPost[];
  } catch {
    return rejectWithValue('Server connection error');
  }
});

// Update current user profile
export const updateUserProfile = createAsyncThunk<
  UserProfile,
  UpdateProfileData,
  { state: RootState; rejectValue: string }
>(
  'users/updateUserProfile',
  async (profileData, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;

      if (!token) {
        return rejectWithValue('Authentication required');
      }

      const formData = new FormData();

      if (profileData.fullName !== undefined) {
        formData.append('fullName', profileData.fullName);
      }

      if (profileData.username !== undefined) {
        formData.append('username', profileData.username);
      }

      if (profileData.bio !== undefined) {
        formData.append('bio', profileData.bio);
      }

      if (profileData.website !== undefined) {
        formData.append('website', profileData.website);
      }

      if (profileData.avatar) {
        formData.append('avatar', profileData.avatar);
      }

      const response = await fetch(`${API_URL}/me`, {
        method: 'PATCH',
        headers: getAuthHeaders(token),
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || 'Failed to update profile');
      }

      return data.user as UserProfile;
    } catch {
      return rejectWithValue('Server connection error');
    }
  },
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearUserProfile: (state) => {
      state.profile = null;
      state.posts = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load profile';
      })
      .addCase(fetchUserPosts.fulfilled, (state, action) => {
        state.posts = action.payload;
      })
      .addCase(fetchUserPosts.rejected, (state, action) => {
        state.error = action.payload || 'Failed to load user posts';
      })
      .addCase(updateUserProfile.pending, (state) => {
        state.updating = true;
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.updating = false;

        if (state.profile?.user._id === action.payload._id) {
          state.profile.user = action.payload;
        }
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.updating = false;
        state.error = action.payload || 'Failed to update profile';
      });
  },
});

export const { clearUserProfile } = usersSlice.actions;

export default usersSlice.reducer;
