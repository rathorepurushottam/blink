import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText, {
  BLACK,
  BLACKOPACITY,
  BOLD,
  FORTEEN,
  LIGHTGREY,
  Poppins_BOLD,
  Poppins_REGULAR,
  Poppins_SEMI_BOLD,
  SEMI_BOLD,
  TWELVE,
  TWENTY_FIVE,
  WHITE,
} from "../common/AppText";
import FastImage from "react-native-fast-image";
import { appIcon, appleIcon, googleIcon } from "../helper/images";
import { colors } from "../theme/color";
import { Input } from "../common/Input";
import NavigationService from "../navigation/NavigationService";
import {
  FORGOT_SCREEN,
  LOGIN_SCREEN,
  REGISTER_SCREEN,
  REGISTER_WITH_PHONE,
  UPLOAD_PHOTO_SCREEN,
} from "../navigation/routes";
import { useEffect, useState } from "react";
import { toastAlert, validateEmail, validatePassword } from "../helper/utility";
import { login, socialLogin } from "../actions/authActions";
import { useDispatch } from "react-redux";
import { SpinnerSecond } from "../common/SnipperSecond";
import KeyBoardAware from "../common/KeyBoardAware";
import { authorize } from 'react-native-app-auth';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { jwtDecode } from 'jwt-decode';
import { setLoading } from "../slices/authSlice";

// Google OAuth Config
const config = {
  issuer: 'https://accounts.google.com',
  clientId: '563755085859-87ul97ic5e6sfagli5ltfjkg160fe9ec.apps.googleusercontent.com',
  // Must match AndroidManifest data scheme/host/path
  redirectUrl: 'com.googleusercontent.apps.563755085859-e13lg7m5lan2ado2pun9p3cslrjlpu6q:/oauth2redirect/google',
  scopes: ['openid', 'profile', 'email'],
  additionalParameters: {},
  serviceConfiguration: {
    authorizationEndpoint: 'https://accounts.google.com/o/oauth2/auth',
    tokenEndpoint: 'https://oauth2.googleapis.com/token',
    revocationEndpoint: 'https://oauth2.googleapis.com/revoke',
  },
};

const Login = () => {
  const dispatch = useDispatch();
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(true);
  const [isGoogleSignInInProgress, setIsGoogleSignInInProgress] = useState(false);

  // Configure native Google Sign-In once
  useEffect(() => {
    try {
      GoogleSignin.configure({
        webClientId: '563755085859-bolsdggpk815ad6tvifl8ra2qmvg0csc.apps.googleusercontent.com',
        offlineAccess: true,
        forceCodeForRefreshToken: true,
      });
    } catch (e) {
      console.warn('GoogleSignin.configure error', e);
    }

    // Cleanup function to handle component unmounting
    return () => {
      // Reset Google Sign-In state when component unmounts
      setIsGoogleSignInInProgress(false);
    };
  }, []);


  const onSubmit = () => {
    if (!emailId) {
      toastAlert.showToastError("Please Enter Email");
      return;
    }
    if (!validateEmail(emailId)) {
      toastAlert.showToastError("Please Enter Correct Email");
      return;
    }
    if (!password) {
      toastAlert.showToastError("Please Enter Password");
      return;
    }
    if (!validatePassword(password)) {
      toastAlert.showToastError(
        "Password Must have at least 8 characters and one Uppercase one lowercase and a special character and number"
      );
      return;
    }

    let data = {
      mobile_or_email: emailId,
      password: password,
      device_type: Platform.OS === "android" ? "1" : "2",
    };

    dispatch(login(data));
  };

  const signInWithGoogle = async () => {
    // Prevent multiple simultaneous calls
    if (isGoogleSignInInProgress) {
      console.log('Google Sign-In already in progress, ignoring duplicate call');
      return;
    }

    try {
      console.log('Starting Google Sign-In...');
      setIsGoogleSignInInProgress(true);
      dispatch(setLoading(true));
      // Prefer native Google sign-in (no external browser)
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      const account = await GoogleSignin.signIn();
      console.log('Native Google account:', account);

      let data = {
        social_id: account?.data?.idToken, // or use serverAuthCode if your backend expects it
        social_type: "Google",
        social_data: {
          id: account?.data?.user?.id,
          name: account?.data?.user?.name,
          email: account?.data?.user?.email,
          photoUrl: account?.data?.user?.photo,
          socialType: "Google",
          token: account?.data?.idToken, // can also send accessToken if you fetch it
        },
        device_type: Platform.OS === "android" ? "1" : "2",

      };

      dispatch(socialLogin(data));
      // await api.post('/login', userData);

    } catch (error) {
      console.error('Google Sign In Error:', error);
      
      // Handle specific error types
      if (error.message && error.message.includes('User cancelled flow')) {
        toastAlert.showToastError('Google Sign-In was cancelled');
      } else if (error.message && error.message.includes('Network error')) {
        toastAlert.showToastError('Network error. Please check your internet connection.');
      } else if (error.message && error.message.includes('Invalid client')) {
        toastAlert.showToastError('Google Sign-In configuration error. Please contact support.');
      } else if (error?.code === statusCodes.SIGN_IN_CANCELLED) {
        toastAlert.showToastError('Google Sign-In was cancelled');
      } else if (error?.code === statusCodes.IN_PROGRESS) {
        toastAlert.showToastError('Google Sign-In already in progress');
      } else if (error?.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        toastAlert.showToastError('Google Play Services not available or outdated');
      } else {
        const fallbackMessage = (typeof error === 'string' && error) || error?.message || error?.error || error?.error_description || 'Google Sign-In failed. Please try again.';
        toastAlert.showToastError(fallbackMessage);
      }
    } finally {
      setIsGoogleSignInInProgress(false);
      dispatch(setLoading(false));
    }
  };

  return (
    <AppSafeAreaView>
      <KeyBoardAware>
        <View style={{ alignItems: "center", marginTop: 30 }}>
          <FastImage
            source={appIcon}
            resizeMode="contain"
            style={{ width: 50, height: 60 }}
          />
          <AppText
            type={TWENTY_FIVE}
            weight={Poppins_REGULAR}
            style={{ marginTop: 20, marginBottom: 15 }}
          >
            Sign In
          </AppText>

          <Input
            placeholder={"example@gmail.com"}
            mainContainer={{ width: "80%" }}
            cursorColor={colors.black}
            value={emailId}
            onChangeText={(value) => setEmailId(value)}
          />
          <Input
            placeholder={"************"}
            mainContainer={{ width: "80%" }}
            cursorColor={colors.black}
            value={password}
            isSecure
            secureTextEntry={showPass}
            onPressVisible={() => setShowPass(!showPass)}
            onChangeText={(value) => setPassword(value)}
          />
          <View style={{ width: "80%", marginVertical: 10 }}>
            <AppText
              type={TWELVE}
              color={LIGHTGREY}
              onPress={() => NavigationService.navigate(FORGOT_SCREEN)}
            >
              Forgot Password?
            </AppText>
          </View>

          <TouchableOpacity
            style={{
              backgroundColor: "#471749",
              justifyContent: "center",
              alignItems: "center",
              paddingVertical: 15,
              width: "30%",
              borderRadius: 15,
              alignSelf: "center",
              marginVertical: 10,
            }}
            onPress={onSubmit}
          >
            <AppText color={WHITE} weight={SEMI_BOLD}>
              Continue
            </AppText>
          </TouchableOpacity>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginVertical: 20,
              gap: 15,
            }}
          >
            <View
              style={{ borderColor: "#D9D9D9", borderWidth: 0.5, width: 90 }}
            />
            <AppText color={BLACKOPACITY} type={FORTEEN}>
              Sign In with
            </AppText>
            <View
              style={{ borderColor: "#D9D9D9", borderWidth: 0.5, width: 90 }}
            />
          </View>
          <TouchableOpacity 
            style={[
              styles.signOptionView, 
              isGoogleSignInInProgress && { opacity: 0.6 }
            ]} 
            onPress={signInWithGoogle}
            disabled={isGoogleSignInInProgress}
          >
            <FastImage
              source={googleIcon}
              resizeMode="contain"
              style={{ width: 16, height: 16 }}
            />
            <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD}>
              {isGoogleSignInInProgress ? 'Signing In...' : 'Sign In with Google'}
            </AppText>
          </TouchableOpacity>
          {Platform.OS === "ios" && (
            <View style={[styles.signOptionView, { marginVertical: 15 }]}>
              <FastImage
                source={appleIcon}
                resizeMode="contain"
                style={{ width: 22, height: 22 }}
              />
              <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD}>
                Sign In with Apple
              </AppText>
            </View>
          )}

          <TouchableOpacity
            style={[styles.signTOptionView]}
            onPress={() =>
              NavigationService.navigate(REGISTER_WITH_PHONE, { from: "login" })
            }
          >
            <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD} color={WHITE}>
              Sign In with Phone Number
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              marginTop: 20,
              gap: 5,
            }}
            onPress={() => NavigationService.navigate(REGISTER_SCREEN)}
          >
            <AppText color={LIGHTGREY} weight={SEMI_BOLD}>
              Don’t have an Account?
            </AppText>
            <AppText
              weight={Poppins_BOLD}
              style={{
                textDecorationLine: "underline",
                color: "#471749",
              }}
            >
              Join Us
            </AppText>
          </TouchableOpacity>
          <View style={{ marginVertical: 20, paddingHorizontal: 30 }}>
            <Text
              style={{
                color: "#471749",
                textAlign: "center",
                fontWeight: "500",
                fontSize: 10
              }}
            >
              By tapping “Continue”, you are agree our Terms. Learn how we
              process your data in our privacy policy and cookies policy.
            </Text>
          </View>
        </View>
        <SpinnerSecond />
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  signOptionView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.white,
    borderRadius: 15,
    height: 55,
    width: "80%",
  },
  signTOptionView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#DB8ACD',
    borderRadius: 15,
    height: 55,
    width: "80%",
    marginTop: 20
  },
});
