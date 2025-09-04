import {createSlice} from '@reduxjs/toolkit';

export const initialState = {
  isLoading: false,
  userData: undefined,
  localProfile: {},
};
export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading: (state, {payload}) => {
      state.isLoading = payload;
    },
    setUserData: (state, {payload}) => {
      state.userData = payload;
    },
    setLocalProfile: (state, {payload}) => {
      state.localProfile = payload;
    },
  },
});

export const {setLoading, setUserData, setLocalProfile} = authSlice.actions;

export default authSlice.reducer;