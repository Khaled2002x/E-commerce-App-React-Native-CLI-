import { createSlice } from '@reduxjs/toolkit';

export const authSlice = createSlice({
  name: 'auth',

  initialState: {
    token: '',
  },
  reducers: {
    SetToken: (state, action) => {
      state.token = action.payload;
    },
    logout: state => {
      state.token = '';
    },
  },
});
export const { SetToken, logout } = authSlice.actions;
export default authSlice.reducer;
