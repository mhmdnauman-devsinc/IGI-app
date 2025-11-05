import {createSlice} from '@reduxjs/toolkit';

const initalState = {
  requestTypes: [],
  selectedPolicy: null,
  selectedPolicyObject: null,
  isIntro: true,
  unreadNotification: 0,
  settings: null,
};

export const generalSlice = createSlice({
  name: 'generalSlice',
  initialState: initalState,
  reducers: {
    setPolicy: (state, action) => {
      state.selectedPolicy = action.payload;
    },
    setRequestTypes: (state, action) => {
      state.requestTypes = action.payload;
    },
    setIsIntro: (state, action) => {
      state.isIntro = action.payload;
    },
    setNotification: (state, action) => {
      state.unreadNotification = action.payload;
    },
    setSelectedPolicyObject: (state, action) => {
      state.selectedPolicyObject = action.payload;
    },
    setIncreseCount: state => {
      state.unreadNotification = state.unreadNotification + 1;
    },
    setDecreseCount: state => {
      if (state?.unreadNotification > 0) {
        state.unreadNotification = state.unreadNotification - 1;
      }
    },
    setSettings: (state, action) => {
      state.settings = action.payload;
    },
  },
});
export const {
  setRequestTypes,
  setSettings,
  setPolicy,
  setIsIntro,
  setNotification,
  setIncreseCount,
  setDecreseCount,
  setSelectedPolicyObject,
} = generalSlice.actions;
export const generalReducer = generalSlice.reducer;
