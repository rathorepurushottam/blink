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
  TWENTY_FIVE,
  WHITE,
} from "../common/AppText";
import FastImage from "react-native-fast-image";
import { appIcon, appleIcon, googleIcon } from "../helper/images";
import { colors } from "../theme/color";
import { Input } from "../common/Input";
import NavigationService from "../navigation/NavigationService";
import { LOGIN_SCREEN, REGISTER_WITH_PHONE } from "../navigation/routes";
import { useEffect, useState } from "react";
import { toastAlert, validateEmail, validatePassword } from "../helper/utility";
import { useDispatch } from "react-redux";
import { register, socialLogin } from "../actions/authActions";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLoading } from "../slices/authSlice";
import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { jwtDecode } from "jwt-decode";
import { SpinnerSecond } from "../common/SnipperSecond";

// Configure native Google Sign-In

const Register = () => {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState("");
  const [showPass, setShowPass] = useState(true);
  const [isGoogleSignInInProgress, setIsGoogleSignInInProgress] =
    useState(false);

  useEffect(() => {
    try {
      GoogleSignin.configure({
        webClientId:
          "563755085859-87ul97ic5e6sfagli5ltfjkg160fe9ec.apps.googleusercontent.com",
        offlineAccess: true,
        forceCodeForRefreshToken: true,
      });
    } catch (e) {
      console.warn("GoogleSignin.configure error (Register)", e);
    }

    // Cleanup function to handle component unmounting
    return () => {
      // Reset Google Sign-In state when component unmounts
      setIsGoogleSignInInProgress(false);
    };
  }, []);

  const onSubmit = () => {
    if (!name) {
      toastAlert.showToastError("Please Enter Name");
      return;
    }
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
      email: emailId,
      password: password,
      name: name,
      device_type: Platform.OS === "android" ? "1" : "2",
    };

    dispatch(register(data));
  };

  const signUp = async () => {
    // Prevent multiple simultaneous calls
    if (isGoogleSignInInProgress) {
      console.log(
        "Google Sign-In already in progress, ignoring duplicate call"
      );
      return;
    }

    try {
      console.log("Starting Google Sign-Up...");
      setIsGoogleSignInInProgress(true);
      dispatch(setLoading(true));

      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });
      const account = await GoogleSignin.signIn();
      // console.log('Native Google account (register):', account);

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
    } catch (error) {
      console.error("Google Sign Up Error:", error);
      if (error?.code === statusCodes.SIGN_IN_CANCELLED) {
        toastAlert.showToastError("Google Sign-In was cancelled");
      } else if (error?.code === statusCodes.IN_PROGRESS) {
        toastAlert.showToastError("Google Sign-In already in progress");
      } else if (error?.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        toastAlert.showToastError(
          "Google Play Services not available or outdated"
        );
      } else {
        const msg =
          (typeof error === "string" && error) ||
          error?.message ||
          "Google Sign-In failed. Please try again.";
        toastAlert.showToastError(msg);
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
            Join us with
          </AppText>
          <TouchableOpacity
            style={[
              styles.signOptionView,
              isGoogleSignInInProgress && { opacity: 0.6 },
            ]}
            onPress={signUp}
            disabled={isGoogleSignInInProgress}
          >
            <FastImage
              source={googleIcon}
              resizeMode="contain"
              style={{ width: 16, height: 16 }}
            />
            <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD}>
              {isGoogleSignInInProgress
                ? "Signing Up..."
                : "Sign Up with Google"}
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
                Sign Up with Apple
              </AppText>
            </View>
          )}

          <TouchableOpacity
            style={[styles.signTOptionView]}
            onPress={() => NavigationService.navigate(REGISTER_WITH_PHONE)}
          >
            <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD} color={WHITE}>
              Sign Up with Phone Number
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
              Join Us with Email
            </AppText>
            <View
              style={{ borderColor: "#D9D9D9", borderWidth: 0.5, width: 90 }}
            />
          </View>
          <Input
            placeholder={"Enter Your Name"}
            mainContainer={{ width: "80%" }}
            cursorColor={colors.black}
            value={name}
            onChangeText={(value) => setName(value)}
          />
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
          <TouchableOpacity
            style={{
              backgroundColor: "#471749",
              justifyContent: "center",
              alignItems: "center",
              paddingVertical: 15,
              width: "30%",
              borderRadius: 15,
              alignSelf: "center",
              marginTop: 20,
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
              justifyContent: "center",
              alignItems: "center",
              marginTop: 20,
              gap: 5,
            }}
          >
            <AppText color={LIGHTGREY} weight={SEMI_BOLD}>
              Already have an Account?
            </AppText>
            <AppText
              weight={Poppins_BOLD}
              style={{
                textDecorationLine: "underline",
                color: "#471749",
              }}
              onPress={() => NavigationService.navigate(LOGIN_SCREEN)}
            >
              Sign In
            </AppText>
          </View>
          <View style={{ marginVertical: 30, paddingHorizontal: 30 }}>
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
      </KeyBoardAware>
      <SpinnerSecond />
    </AppSafeAreaView>
  );
};

export default Register;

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
    marginBottom: 20,
  },
  signTOptionView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#DB8ACD",
    borderRadius: 15,
    height: 55,
    width: "80%",
  },
});
