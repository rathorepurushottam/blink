import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import FastImage from "react-native-fast-image";
import { appIcon } from "../helper/images";
import AppText, {
  BLACKOPACITY,
  LIGHTGREY,
  Poppins_BOLD,
  Poppins_REGULAR,
  SEMI_BOLD,
  SIXTEEN,
  TWENTY_FIVE,
  WHITE,
} from "../common/AppText";
import { Input } from "../common/Input";
import NavigationService from "../navigation/NavigationService";
import { LOGIN_SCREEN, RESET_PASSWORD_SCREEN } from "../navigation/routes";
import CountryPicker from "react-native-country-picker-modal";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { colors } from "../theme/color";
import { toastAlert, validateEmail } from "../helper/utility";
import { sendOtp } from "../actions/authActions";
import { SpinnerSecond } from "../common/SnipperSecond";

const Forgot = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("Email");
  const [emailId, setEmailId] = useState("");
  const [countryCode, setCountryCode] = useState("IN");
  const [callingCode, setCallingCode] = useState("91");
  const [phoneNumber, setPhoneNumber] = useState("");

  const onSubmit = () => {
    if (activeTab === "Email") {
      if (!emailId) {
        toastAlert.showToastError("Please Enter Email");
        return;
      }
      if (!validateEmail(emailId)) {
        toastAlert.showToastError("Please Enter Correct Email");
        return;
      }
    } else {
      if (!phoneNumber) {
        toastAlert.showToastError("Please Enter Phone Number");
        return;
      }
    }
    let data;
    if (activeTab === "Email") {
      data = {
        mobile_or_email: emailId,
        objective: "reset_password",
      };
    } else {
      data = {
        mobile_or_email: phoneNumber,
        country_code: `+${callingCode}`,
        objective: "reset_password",
      };
    }

    dispatch(sendOtp(data, false, true));
    // NavigationService.navigate(RESET_PASSWORD_SCREEN, { data: emailId });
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
          Forgot Password?
        </AppText>
        <AppText
          color={LIGHTGREY}
          style={{ textAlign: "center", paddingHorizontal: 50 }}
        >
          Enter the email or mobile number associated with your account and
          we’ll send you a link to reset your password.
        </AppText>

        <View
          View
          style={{
            width: "80%",
            marginTop: 20,
            flexDirection: "row",
            justifyContent: "space-around",
          }}
        >
          <TouchableOpacity
            style={
              activeTab === "Email" ? styles.selectedTab : styles.unSelectedTab
            }
            onPress={() => setActiveTab("Email")}
          >
            <AppText
              type={SIXTEEN}
              style={{
                color: activeTab === "Email" ? "#471749" : colors.white,
              }}
            >
              Email
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={
              activeTab === "Mobile" ? styles.selectedTab : styles.unSelectedTab
            }
            onPress={() => setActiveTab("Mobile")}
          >
            <AppText
              type={SIXTEEN}
              style={{
                color: activeTab === "Mobile" ? "#471749" : colors.white,
              }}
            >
              Mobile
            </AppText>
          </TouchableOpacity>
        </View>
        <View style={{ width: "80%", marginVertical: 10 }}>
          {activeTab === "Email" ? (
            <Input
              placeholder={"Enter Email"}
              cursorColor={colors.black}
              value={emailId}
              onChangeText={(value) => setEmailId(value)}
            />
          ) : (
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
                keyboardType="number-pad"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                maxLength={10}
              />
            </View>
          )}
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
            color: '#471749'
          }}
          onPress={() => NavigationService.navigate(LOGIN_SCREEN)}
        >
          Back to Sign In
        </AppText>
      </View>
      <SpinnerSecond />
    </AppSafeAreaView>
  );
};

export default Forgot;

const styles = StyleSheet.create({
  selectedTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#471749",
    width: "25%",
    alignItems: "center",
  },
  unSelectedTab: {
    borderBottomWidth: 2,
    borderBottomColor: colors.white,
    width: "25%",
    alignItems: "center",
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
  countryPicker: { marginRight: 5 },
  callingCode: { fontSize: 16, fontWeight: "500", marginRight: 8 },
  phoneInput: { flex: 1, fontSize: 16 },
  infoText: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 20,
  },
});
