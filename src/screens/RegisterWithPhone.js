import React, { useState } from "react";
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
import CountryPicker from "react-native-country-picker-modal";
import { appIcon, logo } from "../helper/images";
import FastImage from "react-native-fast-image";
import KeyBoardAware from "../common/KeyBoardAware";
import AppSafeAreaView from "../common/AppSafeAreaView";
import NavigationService from "../navigation/NavigationService";
import { MOBILE_OTP_SCREEN } from "../navigation/routes";
import { toastAlert } from "../helper/utility";
import { useDispatch } from "react-redux";
import { sendOtp } from "../actions/authActions";
import { useRoute } from "@react-navigation/native";
import { SpinnerSecond } from "../common/SnipperSecond";
import { colors } from "../theme/color";

export default function PhoneNumberScreen() {
  const route = useRoute();
  const from = route?.params?.from || "register";
  console.log("Route Params:", typeof route?.params?.from);
  const dispatch = useDispatch();
  const [countryCode, setCountryCode] = useState("IN");
  const [callingCode, setCallingCode] = useState("91");
  const [phoneNumber, setPhoneNumber] = useState("");

  const onSubmit = () => {
    if(!phoneNumber) {
      toastAlert.showToastError('Please Enter Phone Number');
      return;
    };
    let data = {
      mobile_or_email: phoneNumber,
      country_code: `+${callingCode}`,
      objective: from === "login"  ? "login" :"register"
    }
    dispatch(sendOtp(data, true, false));
  };

  

  return (
    <AppSafeAreaView style={styles.container}>
      <KeyBoardAware>
        {/* Logo */}
        <FastImage
          source={appIcon}
          resizeMode="contain"
          style={{ width: 65, height: 65, alignSelf: "center", marginTop: 30 }}
        />

        {/* Title */}
        <Text style={styles.title}>What’s your mobile number?</Text>

        {/* Phone Input */}
        <View style={styles.phoneContainer}>
          <CountryPicker
            countryCode={countryCode}
            withFilter
            withFlag
            withCallingCode
            withEmoji
      
            onSelect={(country) => {
              setCountryCode(country.cca2);
              setCallingCode(country.callingCode[0]);
            }}
            
            containerButtonStyle={styles.countryPicker}
          />
          <Text style={styles.callingCode}>+{callingCode}</Text>
          <TextInput
            style={styles.phoneInput}
            placeholder="xxx xxxx"
            placeholderTextColor={'#979797'}
            keyboardType="number-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            maxLength={10}
          />
        </View>

        {/* Info Text */}
        <Text style={styles.infoText}>
          Add your mobile number, we will send you{" "}
          <Text style={{ fontWeight: "bold" }}>6 Digit</Text> verification code.
        </Text>

        {/* Button */}
        <TouchableOpacity style={styles.button} onPress={onSubmit}>
          <Text style={styles.buttonText}>Send OTP</Text>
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
  logo: { width: 90, height: 90, resizeMode: "contain", marginTop: 50 },
  title: {
    fontSize: 25,
    fontWeight: "300",
    textAlign: "center",
    marginVertical: 20,
    color: "#000",
  },
  phoneContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: "center",
    marginTop: 20,
    width: "100%",
  },
  countryPicker: { color: colors.black },
  callingCode: { fontSize: 16, fontWeight: "400", color: "#000000" },
  phoneInput: { flex: 1, fontSize: 16, color: colors.black },
  infoText: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 20,
  },
  button: {
    backgroundColor: "#471749",
    borderRadius: 15,
    paddingVertical: 14,
    width: "35%",
    marginTop: 20,
    alignSelf: "center"
  },
  buttonText: { color: "#fff", fontSize: 14, alignSelf: "center" },
});
