import { Share, ToastAndroid, Platform, Alert } from "react-native";
import { request, PERMISSIONS, RESULTS } from "react-native-permissions";
import { interBold } from "../theme/typography";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Geolocation from "@react-native-community/geolocation";
import { USER_TOKEN_KEY, LOCAL_PROFILE_KEY } from "./Constants";
import { appOperation } from "../appOperation";

export const BASE_URL = 'http://207.180.213.153:3322/';
// export const BASE_URL = 'http://192.168.29.239:3322/';

export const IMAGE_BASE_URL = 'http://207.180.213.153:3322/';
// export const IMAGE_BASE_URL = 'http://192.168.29.239:3322/';

export const onAppStart = async (store) => {
  try {
    const customerToken = await AsyncStorage.getItem(USER_TOKEN_KEY);
    appOperation.setCustomerToken(customerToken);

    // hydrate localProfile
    const localProfileStr = await AsyncStorage.getItem(LOCAL_PROFILE_KEY);
    if (localProfileStr) {
      const localProfile = JSON.parse(localProfileStr);
      store.dispatch({ type: 'auth/setLocalProfile', payload: localProfile });
    }

    // persist localProfile on changes (debounced)
    let saveTimeout = null;
    store.subscribe(() => {
      const state = store.getState?.();
      if (!state?.auth) return;
      const profile = state.auth.localProfile || {};
      if (saveTimeout) clearTimeout(saveTimeout);
      saveTimeout = setTimeout(() => {
        AsyncStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(profile)).catch(() => {});
      }, 200);
    });
  } catch (error) {
    console.log(error);
  }
};


export const toastAlert = {
    // showToastSuccess: (message, duration = 2500) => { },
    showToastError: (message, duration = 2500) => {
      if (Platform.OS === 'android') {
        ToastAndroid.show(message, ToastAndroid.BOTTOM, ToastAndroid.LONG);
      } else {
        Alert.alert('Blink', message);
      }
    },
  };

  export const validatePhoneNumber = (phoneNumber) => {
    const expression =
    /^(\+91[\-\s]?)?[0]?(91)?[789]\d{9}$/;
    return expression.test(phoneNumber);
  };

  export const validateEmail = (email) => {
    // Hermes-friendly simple email pattern
    const expression = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return expression.test(email);
  };


  export const validatePassword = (value) => {
    const expression =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/i;
  
    return expression.test(value);
  };

  export const logError = error => {
    console.log(error);
  };

  export const shareToAny = (message) => {
    const shareOptions = {
      message: message,
    };
    try {
      Share.share(shareOptions);
  
    } catch (error) {
      console.log(error)
    }
  };

  export const shareMessage = code => {
    let temp = `Join through my referral link, and we’ll both score some awesome rewards! 💰\n\n1. Download the PokerTales app from here: https://pokertales.com/download-apk/${code}\n2. Get ₹25 Bonus Instantly.\n\n Let’s play and have fun!`;
    return temp;
  };

  export const calculateAge = (dob) => {
    // const dob = "1993-09-20T00:00:00.000Z";
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();

    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    return age;
  };



  export async function requestLocationPermission() {
    try {
      let permission;
  
      if (Platform.OS === "ios") {
        permission = PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;
      } else {
        permission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
      }
  
      const result = await request(permission);
  
      switch (result) {
        case RESULTS.GRANTED:
          console.log("Location permission granted ✅");
          return true;
        case RESULTS.DENIED:
          console.log("Location permission denied ❌");
          return false;
        case RESULTS.BLOCKED:
          console.log("Permission blocked — open settings ⚠️");
          return false;
      }
    } catch (err) {
      console.warn("Error checking location permission:", err);
      return false;
    }
  };


  export const getLocationFast = async (onLocation) => {
    const granted = await requestLocationPermission();
    if (!granted) {
      Alert.alert("Permission Denied", "Please enable location permissions.");
      return;
    }
  
    // 1️⃣ Get cached/quick network location first (fast)
    Geolocation.getCurrentPosition(
      (pos) => {
        console.log("⚡ Quick cached/network location:", pos);
        onLocation(pos, true); // pass `true` to indicate it's quick estimate
      },
      (err) => {
        console.warn("No quick cached location:", err);
      },
      {
        enableHighAccuracy: false,
        timeout: 5000,
        maximumAge: 10000, // up to 10s old
      }
    );
  
    // 2️⃣ Try to get more accurate GPS in parallel
    Geolocation.getCurrentPosition(
      (pos) => {
        console.log("📍 Accurate GPS location:", pos);
        onLocation(pos, false); // update with accurate fix
      },
      (err) => {
        console.warn("GPS fetch failed:", err);
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      }
    );
  };