import {combineReducers} from 'redux';
import authSlice from '../slices/authSlice';
import profileSlice from '../slices/profileSlice';
import { CLEAR_STORE } from './types';
// import homeSlice from '../slices/homeSlice';

const appReducer = combineReducers({
  auth: authSlice,
  profile: profileSlice,
//   home: homeSlice,
});

export default (state, action) => {
  if (action.type === CLEAR_STORE) {
    state = undefined; // Reset entire state
  }
  return appReducer(state, action);
};
