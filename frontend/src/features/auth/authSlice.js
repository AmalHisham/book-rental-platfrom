import { createSlice } from '@reduxjs/toolkit';

const loadFromStorage = () => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    const userRaw = localStorage.getItem('authUser');
    if (accessToken && userRaw) {
      return {
        user: JSON.parse(userRaw),
        accessToken,
        isAuthenticated: true,
      };
    }
  } catch {
    // corrupted storage — fall through
  }
  return { user: null, accessToken: null, isAuthenticated: false };
};


const initialState = {
  ...loadFromStorage(),
  loading: false,
  error: null,
};


const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action) {
      const { user, accessToken, refreshToken } = action.payload;
      state.user = user;
      state.accessToken = accessToken;
      state.isAuthenticated = true;
      state.error = null;
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('authUser', JSON.stringify(user));
    },
    logout(state) {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('authUser');
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { setCredentials, logout, setLoading, setError } = authSlice.actions;
export default authSlice.reducer;