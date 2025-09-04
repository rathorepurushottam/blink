import { TouchableOpacity, View } from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import FastImage from "react-native-fast-image";
import { appIcon } from "../helper/images";
import AppText, {
  BLACKOPACITY,
  LIGHTGREY,
  Poppins_BOLD,
  Poppins_REGULAR,
  SEMI_BOLD,
  TWENTY_FIVE,
  WHITE,
} from "../common/AppText";
import { Input } from "../common/Input";
import NavigationService from "../navigation/NavigationService";
import { LOGIN_SCREEN } from "../navigation/routes";
import { useRoute } from "@react-navigation/native";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toastAlert, validatePassword } from "../helper/utility";
import { forgotPassword } from "../actions/authActions";

const ResetPassword = () => {
  const route = useRoute();
  const dispatch = useDispatch();
  let {mobile_or_email, otp} = route?.params?.data;
  console.log(route?.params?.data, "ResetPassword");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const onSubmit = () => {
    if (!password) {
      toastAlert.showToastError("Please Enter New Password");
      return;
    }
    if (!validatePassword(password)) {
      toastAlert.showToastError(
        "Password Must have at least 8 characters and one Uppercase one lowercase and a special character and number"
      );
      return;
    }

    if (!confirmPass) {
      toastAlert.showToastError("Please Enter Confirm Password");
      return;
    }
    if (password !== confirmPass) {
      toastAlert.showToastError(
        "New Password and Confirm Password doest not match"
      );
      return;
    }

    let data = {
      mobile_or_email: mobile_or_email,
      otp: otp,
      new_password: password,
    };

    dispatch(forgotPassword(data));
  };
  return (
    <AppSafeAreaView>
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
          Reset Password
        </AppText>
        <AppText
          color={LIGHTGREY}
          style={{ textAlign: "center", paddingHorizontal: 50 }}
        >
          Create a new password for your account. Make sure it’s strong and
          something you’ll remember.
        </AppText>
        <View style={{ width: "80%", marginVertical: 15 }}>
          <Input
            placeholder={"Enter New Password"}
            secureTextEntry={true}
            value={password}
            onChangeText={(value) => setPassword(value)}
          />
          <Input
            placeholder={"Confirm New Password"}
            secureTextEntry={true}
            value={confirmPass}
            onChangeText={(value) => setConfirmPass(value)}
          />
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
            marginVertical: 15,
          }}
          onPress={onSubmit}
        >
          <AppText color={WHITE} weight={SEMI_BOLD}>
            Save
          </AppText>
        </TouchableOpacity>
        <AppText
          weight={Poppins_BOLD}
          style={{
            textDecorationLine: "underline",
            marginTop: 20,
            color: "#471749"
          }}
          onPress={() => NavigationService.navigate(LOGIN_SCREEN)}
        >
          Back to Sign In
        </AppText>
      </View>
    </AppSafeAreaView>
  );
};

export default ResetPassword;
