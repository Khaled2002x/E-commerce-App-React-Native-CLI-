import { createSlice } from '@reduxjs/toolkit';

export const authSlice = createSlice({
  name: 'auth',

  initialState: {
    userName: '',
    token: '',
  },
  reducers: {
    SetToken: (state, action) => {
      state.token = action.payload?.token ?? '';
      state.userName = action.payload?.user?.name ?? '';
    },
    logout: state => {
      state.token = '';
      state.userName = '';
    },
  },
});
export const { SetToken, logout } = authSlice.actions;
export default authSlice.reducer;
