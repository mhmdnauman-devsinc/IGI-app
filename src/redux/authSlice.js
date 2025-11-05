import {createSlice} from '@reduxjs/toolkit';

const initalState = {
  user: null,
  token: null,
  biometric: null,
  showSplash: true,
};
export const authSlice = createSlice({
  name: 'authSlice',
  initialState: initalState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setToken: (state, action) => {
      state.token = action.payload;
    },
    setBiometric: (state, action) => {
      state.biometric = action.payload;
    },
    setShowSplash: (state, action) => {
      state.showSplash = action.payload;
    },
  },
});
export const {setUser, setToken, setBiometric, setShowSplash} =
  authSlice.actions;
export const authReducer = authSlice.reducer;
