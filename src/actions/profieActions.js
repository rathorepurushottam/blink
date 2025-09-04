import {appOperation} from '../appOperation';
import {logError, toastAlert} from '../helper/utility';
import NavigationService from '../navigation/NavigationService';
import { BOTTOM_NAVIGATION_STACK, PROFILE_INFO_SCREEN, UPLOAD_PHOTO_SCREEN } from '../navigation/routes';
import {setLoading, setLocalProfile} from '../slices/authSlice';
import { setConversation, setHomeFeeds, setMessages, setPublicProfile, setSuperLikeList, setUserMatches, setUserProfile } from '../slices/profileSlice';


export const getUserProfile =
  (isNavigate = false) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.get_profile();
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        dispatch(setUserProfile(response?.data));
        if (isNavigate) {
          if (response?.data?.profile_completion_percentage !== 100) {
            NavigationService.reset(UPLOAD_PHOTO_SCREEN);
          } else {
            NavigationService.reset(BOTTOM_NAVIGATION_STACK);
          }
        }
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };


export const getHomeFeeds =
  (category, hobbies, city,minAge, maxAge, gender, radius) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.get_home_feeds(category, hobbies, city, minAge, maxAge, gender, radius);
      console.log(response, "getHomeFeeds");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        // toastAlert.showToastError(response.message);
        dispatch(setHomeFeeds(response?.data?.users))
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const getConversation =
  () => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.get_conversation();
      // console.log(response, "getConversation");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        // toastAlert.showToastError(response.message);
        dispatch(setConversation(response?.data))
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const getLocation =
  (id, setResults = () => {}) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.get_location(id);
      console.log(response, "getLocation");
      if (!response.success) {
        toastAlert.showToastError(response.message);
      } else {
        // toastAlert.showToastError(response.message);
       setResults(response?.data?.locations);
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const getMessages =
  (id) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.get_messages(id);
      console.log(response, "getMessages");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        // toastAlert.showToastError(response.message);
        dispatch(setMessages(response?.data?.reverse()))
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const getSuperlikeList =
  () => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.get_superlikes_list();
      console.log(response, "getSuperlikeList");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        // toastAlert.showToastError(response.message);
        dispatch(setSuperLikeList(response?.data?.count))
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const getMatches =
  (id) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.get_matches(id);
      // console.log(response, "response");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        // toastAlert.showToastError(response.message);
        dispatch(setUserMatches(response?.data))
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const getPublicProfile =
  (id) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.get_public_profile(id);
      // console.log(response, "response");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        // toastAlert.showToastError(response.message);
        dispatch(setPublicProfile(response?.data));
        NavigationService.navigate(PROFILE_INFO_SCREEN, {data: response?.data})
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const giveSuperLike =
  (id) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.give_super_like(id);
      // console.log(response, "response");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        toastAlert.showToastError(response.message);
        // dispatch(setHomeFeeds(response?.data?.users))
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const giveLike =
  (id) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.give_like(id);
      // console.log(response, "response");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        toastAlert.showToastError(response.message);
        // dispatch(setHomeFeeds(response?.data?.users))
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const uploadProfileImages =
  (data) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.upload_user_images(data);
      // console.log(response, "response");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        toastAlert.showToastError(response.message);
        dispatch(getUserProfile());
        NavigationService.goBack();
        // dispatch(setHomeFeeds(response?.data?.users))
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const createProfile =
  (data, type) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.create_profile(data);
      // console.log(response, "response");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        // toastAlert.showToastError(response.message);
        dispatch(getUserProfile());
        if(type === "register") {
          NavigationService.reset(BOTTOM_NAVIGATION_STACK);
          dispatch(
            setLocalProfile({})
          );
        } else {
          NavigationService.goBack();
        }
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  export const removeProfilePicture =
  (id, formData) => async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const response = await appOperation.customer.remove_profile_picture(id, formData);
      console.log(response, "removeProfilePicture");
      if (!response.status) {
        toastAlert.showToastError(response.message);
      } else {
        toastAlert.showToastError(response.message);
        dispatch(getUserProfile());
      }
    } catch (e) {
        logError(e);
      toastAlert.showToastError(e?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };
