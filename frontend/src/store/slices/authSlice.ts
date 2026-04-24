import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserInfo {
  _id: string;
  name: string;
  email: string;
  role: string;
  token?: string;
}

interface AuthState {
  userInfo: UserInfo | null;
}

// In Next.js, we must be careful with localStorage. 
// We'll hydrate state in a client component.
const initialState: AuthState = {
  userInfo: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<UserInfo>) => {
      state.userInfo = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('userInfo', JSON.stringify(action.payload));
      }
    },
    logout: (state) => {
      state.userInfo = null;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('userInfo');
      }
    },
    restoreUser: (state, action: PayloadAction<UserInfo | null>) => {
      state.userInfo = action.payload;
    }
  },
});

export const { setCredentials, logout, restoreUser } = authSlice.actions;
export default authSlice.reducer;
