import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { appIcon } from "../helper/images";
import KeyBoardAware from "../common/KeyBoardAware";
import FastImage from "react-native-fast-image";
import AppSafeAreaView from "../common/AppSafeAreaView";
import { useDispatch } from "react-redux";
import { useRoute } from "@react-navigation/native";
import AppText from "../common/AppText";
import NavigationService from "../navigation/NavigationService";
import { toastAlert } from "../helper/utility";
import { loginMobile, register, registerWithOtp, sendOtp, verifyOtp } from "../actions/authActions";
import { SpinnerSecond } from "../common/SnipperSecond";
import { colors } from "../theme/color";

export default function ForgotOTP() {
  const route = useRoute();
  const dispatch = useDispatch();
  console.log(route?.params?.data);
  let phoneNumber = route?.params?.data;
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [timer, setTimer] = useState(50);
  const inputs = useRef([]);

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (text, index) => {
    let newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace" && otp[index] === "" && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const onSubmit = () => {
    if (!otp) {
      toastAlert.showToastError("Please Enter OTP");
      return;
    };
    let newOtp = otp.join("");
    let data = {
      mobile_or_email: phoneNumber?.mobile_or_email,
      otp: parseInt(newOtp),
      objective: "reset_password",
  } 
  // if (route?.params?.data?.objective == "login") {
  //   dispatch(loginMobile(data));
  // } else {
  //   dispatch(registerWithOtp(data));
  // }
  dispatch(verifyOtp(data));

  
  };

  const resentOtp = () => {
    let data = {
      mobile_or_email: phoneNumber?.mobile_or_email,
      country_code: phoneNumber?.country_code,
      objective: 'reset_password'
    }
    dispatch(sendOtp(data, false));
    setTimer(50)
  }

  return (
    <AppSafeAreaView style={styles.container}>
      <KeyBoardAware>
        {/* Logo */}
        <FastImage
          source={appIcon}
          resizeMode="contain"
          style={{ width: 50, height: 60, alignSelf: "center", marginTop: 30 }}
        />

        {/* Title */}
        <Text style={styles.title}>Enter Verification Code</Text>

        {/* Info */}
        <Text style={styles.infoText}>A 6 digit code has been sent to :</Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
          <Text style={styles.phoneText}>
            { phoneNumber?.country_code ? `${phoneNumber?.country_code} - ${phoneNumber?.mobile_or_email} `: phoneNumber?.mobile_or_email}
            
          </Text>
          <AppText
            style={styles.changeNumber}
            onPress={() => NavigationService.goBack()}
          >
            Change
          </AppText>
        </View>

        {/* OTP Inputs */}
        <View style={styles.otpContainer}>
          {[1, 2, 3, 4, 5, 6].map((value, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              style={styles.otpInput}
              keyboardType="number-pad"
              maxLength={1}
              value={value}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              onSubmitEditing={onSubmit}
            />
          ))}
        </View>

        {/* Timer */}
        <View style={styles.timerRow}>
          <Text style={styles.timerText}>
            {`00:${timer < 10 ? `0${timer}` : timer}`}
          </Text>
          <TouchableOpacity onPress={resentOtp}>
            <Text style={styles.resendText}>Resend</Text>
          </TouchableOpacity>
        </View>

        {/* Next Button */}
        <TouchableOpacity style={styles.button} onPress={onSubmit}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </KeyBoardAware>
      <SpinnerSecond />
    </AppSafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#F5F5F5",
    alignItems: "center",
    padding: 20,
  },
  logo: { width: 60, height: 60, resizeMode: "contain", marginTop: 50 },
  title: {
    fontSize: 25,
    fontWeight: "300",
    textAlign: "center",
    marginTop: 20,
    color: "#000",
  },
  infoText: { fontSize: 14, color: "#666", marginTop: 10 },
  phoneText: { fontSize: 16, fontWeight: "500", marginTop: 5, color: colors.black },
  changeNumber: {
    color: "#DB8ACD",
    fontWeight: "400",
    textDecorationLine: "underline",
    marginTop: 10,
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    width: "80%",
  },
  otpInput: {
    backgroundColor: "#fff",
    width: "16%",
    height: 50,
    borderRadius: 10,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "500",
    marginHorizontal: 5,
    color: '#000'
  },
  timerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    justifyContent: "space-between",
  },
  timerText: { fontSize: 14, color: "#000", marginRight: 10 },
  resendText: { fontSize: 14, color: "#000", fontWeight: "500" },
  button: {
    backgroundColor: "#471749",
    borderRadius: 15,
    paddingVertical: 14,
    width: "30%",
    marginTop: 30,
    alignSelf: "center"
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    alignSelf: "center",
  },
});
