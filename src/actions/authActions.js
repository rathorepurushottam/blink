import AsyncStorage from '@react-native-async-storage/async-storage';
import {appOperation} from '../appOperation';
import {logError, toastAlert} from '../helper/utility';
import {setLoading, setLocalProfile, setUserData} from '../slices/authSlice';
// import {AppDispatch} from '../store/store';
import {USER_TOKEN_KEY} from '../helper/Constants';
import { CLEAR_STORE, LOGOUT } from "../lib/types";
import NavigationService from '../navigation/NavigationService';
import { 
  AUTHSTACK, 
  BOTTOM_NAVIGATION_STACK, 
  FORGOT_OTP_SCREEN, 
  LOGIN_SCREEN, 
  MOBILE_OTP_SCREEN, 
  RESET_PASSWORD_SCREEN, 
  UPLOAD_PHOTO_SCREEN
} from '../navigation/routes';
import { handlePostLoginNavigation } from '../helper/profileCompletionHelper';
import { useDispatch } from 'react-redux';
import { setUserProfile } from '../slices/profileSlice';
// import {
//   ENTER_OTP_SCREEN,
//   NAVIGATION_AUTH_STACK,
//   NAVIGATION_BOTTOM_TAB_STACK,
//   OTP_VERIFY_SCREEN,
// } from '../navigation/routes';
// import {getUserProfile} from './accountActions';

export const register =
  (data) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.guest.register(data);
      // console.log(response, "response");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        toastAlert.showToastError(response.message);
        appOperation.setCustomerToken(response?.data?.token); 
        await AsyncStorage.setItem(USER_TOKEN_KEY, response?.data?.token);
        dispatch(setUserData(response?.data?.user))
    
        NavigationService.reset(UPLOAD_PHOTO_SCREEN);
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const socialLogin =
  (data) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.guest.socail_login(data);
      console.log(response, "socialLogin");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        toastAlert.showToastError(response.message);
        appOperation.setCustomerToken(response?.data?.token); 
        await AsyncStorage.setItem(USER_TOKEN_KEY, response?.data?.token);
        dispatch(setUserData(response?.data?.user));
        console.log(response?.data?.user?.profile_completion_percentage);
        if (response?.data?.user?.profile_completion_percentage !== 100) {
          NavigationService.reset(UPLOAD_PHOTO_SCREEN);
        } else {
          NavigationService.reset(BOTTOM_NAVIGATION_STACK);
        }

      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };


  export const registerWithOtp =
  (data) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.guest.register_otp(data);
      // console.log(response, "response");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        toastAlert.showToastError(response.message);
        appOperation.setCustomerToken(response?.data?.token); 
        await AsyncStorage.setItem(USER_TOKEN_KEY, response?.data?.token);
        dispatch(setUserData(response?.data?.user));
       NavigationService.reset(UPLOAD_PHOTO_SCREEN);
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };


  export const loginMobile =
  (data) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.guest.login_mobile(data);
      console.log(response, "loginMobile");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        toastAlert.showToastError(response.message);
        appOperation.setCustomerToken(response?.data?.token); 
        await AsyncStorage.setItem(USER_TOKEN_KEY, response?.data?.token);
        dispatch(setUserData(response?.data?.user));
        if (response?.data?.user?.profile_completion_percentage !== 100) {
          NavigationService.reset(UPLOAD_PHOTO_SCREEN);
        } else {
          NavigationService.reset(BOTTOM_NAVIGATION_STACK);
        }
        // Handle post-login navigation based on profile completion
        // handlePostLoginNavigation(response?.data?.user);
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

export const login = (data) => async (dispatch) => {
  // console.log('login', data);
  try {
    dispatch(setLoading(true));
    const response = await appOperation.guest.login(data);
    console.log(response, "login");
    if (!response.status) {
      showError(response.message);
    } else {
      toastAlert.showToastError(response.message);
        appOperation.setCustomerToken(response?.data?.token);
        await AsyncStorage.setItem(USER_TOKEN_KEY, response?.data?.token);
        dispatch(setUserData(response?.data?.user))
        
        // Handle post-login navigation based on profile completion
        if (response?.data?.user?.profile_completion_percentage !== 100) {
          NavigationService.reset(UPLOAD_PHOTO_SCREEN);
        } else {
          NavigationService.reset(BOTTOM_NAVIGATION_STACK);
        }
    }
  } catch (e) {
    logError(e);
    toastAlert.showToastError(e?.message);
  } finally {
    dispatch(setLoading(false));
  }
};


export const forgotPassword =
  (data) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.guest.forgot(data);
      // console.log(response, "response");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        toastAlert.showToastError(response.message);
        NavigationService.reset(LOGIN_SCREEN);
      }
    } catch (e) {
      logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

export const sendOtp =
  (data, isNavigate = false, isForgot = false) =>
  async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.guest.send_otp(data);
      console.log(response, "sendOtp");
      if (response.status) {
        toastAlert.showToastError(response.message);
        isNavigate
          ? NavigationService.navigate(MOBILE_OTP_SCREEN, {data})
          : null;
          isForgot
          ? NavigationService.navigate(FORGOT_OTP_SCREEN, {data})
          : null;
      } else {
        toastAlert.showToastError(response?.message)
      }
    } catch (e) {
      logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const userLogout = () => async (dispatch) => {
    appOperation.setCustomerToken('');
    await AsyncStorage.clear();
    dispatch(setLocalProfile({}));
    dispatch(setUserProfile({}));
    dispatch({ type: LOGOUT });
    NavigationService.reset(AUTHSTACK);
  };


export const verifyOtp = (data) => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const response = await appOperation.guest.verify_otp(data);
    console.log(response, "verifyOtp");
    if (!response.status) {
      console.log(response, "false verifyOtp");
      toastAlert.showToastError(response.message);
    } else {
      console.log(response, "true verifyOtp");
      toastAlert.showToastError(response.message);
      NavigationService.navigate(RESET_PASSWORD_SCREEN, {data: data});
    }
  } catch (e) {
    logError(e);
      toastAlert.showToastError(e?.message);
  } finally {
    dispatch(setLoading(false));
  }
};

// export const logoutAction = () => async () => {
//   appOperation.setCustomerToken('');
//   await AsyncStorage.removeItem(USER_TOKEN_KEY);
//   NavigationService.reset(NAVIGATION_AUTH_STACK);
// };