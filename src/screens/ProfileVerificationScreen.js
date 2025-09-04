import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import KeyBoardAware from "../common/KeyBoardAware";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";
import FastImage from "react-native-fast-image";
import { backIcons, benefitIcon } from "../helper/images";
import AppText, {
  FIFTEEN,
  Poppins_LIGHT,
  Poppins_MEDIUM,
  Poppins_REGULAR,
  Poppins_SEMI_BOLD,
  THIRTEEN,
  TWELVE,
  TWENTY,
  TWENTY_FIVE,
  WHITE,
} from "../common/AppText";
import { poppinsMedium, poppinsRegular } from "../theme/typography";
import { useRef, useState } from "react";

const ProfileVerificationScreen = () => {
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const inputs = useRef([]);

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

  return (
    <AppSafeAreaView>
      <KeyBoardAware>
        <View style={{ flex: 1 }}>
        <View style={{flexDirection: "row", alignItems: "center"}}>
          <TouchableOpacity
            style={{
              alignItems: "center",
              justifyContent: "center",
              margin: 20,
            }}
            onPress={() => NavigationService.goBack()}
          >
            <FastImage
              source={backIcons}
              resizeMode="contain"
              style={{
                width: 25,
                height: 25,
                transform: [{ rotateX: "180deg" }, { rotateY: "3rad" }],
              }}
              tintColor={colors.black}
            />
          </TouchableOpacity>
          <AppText type={TWENTY} weight={Poppins_REGULAR}> Profile Verification</AppText>
        </View>
          <View style={{ marginTop: 10, marginHorizontal: 20 }}>
            
            <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
              For a safer, more authentic dating experience
            </AppText>
            <View style={{ marginTop: 20, gap: 12 }}>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <FastImage
                  source={benefitIcon}
                  style={{ width: 20, height: 20 }}
                  resizeMode="contain"
                />
                <AppText weight={Poppins_MEDIUM}>
                  Confirm you're a real person.
                </AppText>
              </View>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <FastImage
                  source={benefitIcon}
                  style={{ width: 20, height: 20 }}
                  resizeMode="contain"
                />
                <AppText weight={Poppins_MEDIUM}>
                  Get a verification tick on your profile.
                </AppText>
              </View>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <FastImage
                  source={benefitIcon}
                  style={{ width: 20, height: 20 }}
                  resizeMode="contain"
                />
                <AppText weight={Poppins_MEDIUM}>
                  Increase trust and visibility with matches.
                </AppText>
              </View>
            </View>
          </View>
          <View
            style={{
              flex: 1,
              backgroundColor: colors.white,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              marginTop: 30,
              paddingHorizontal: 20,
            }}
          >
            <View
              style={{
                marginTop: 30,
                flexDirection: "row",
                alignItems: "center",
                gap: 20,
              }}
            >
              <AppText type={FIFTEEN}>Mobile Number Verification</AppText>
              <View
                style={{
                  width: 58,
                  height: 21,
                  borderRadius: 12,
                  backgroundColor: "#A1FAC9",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AppText>Verified</AppText>
              </View>
            </View>
            <View
              style={{
                marginTop: 20,
                flexDirection: "row",
                alignItems: "center",
                gap: 20,
              }}
            >
              <AppText type={FIFTEEN}>Email Verification</AppText>
              <View
                style={{
                  width: 65,
                  height: 21,
                  borderRadius: 12,
                  backgroundColor: "#F58D8D",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AppText>Required</AppText>
              </View>
            </View>
            <View
              style={{
                marginTop: 10,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <TextInput
                placeholder="username@example.com"
                placeholderTextColor={"#151515"}
                style={{
                  width: "66%",
                  height: 50,
                  borderWidth: 1,
                  borderColor: "#EEEEEE",
                  borderRadius: 15,
                  paddingHorizontal: 10,
                  fontFamily: poppinsRegular,
                  color: colors.black,
                }}
              />
              <TouchableOpacity
                style={{
                  width: "30%",
                  height: 50,
                  backgroundColor: "#471749",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 15,
                }}
              >
                <AppText color={WHITE} type={THIRTEEN}>
                  Send OTP
                </AppText>
              </TouchableOpacity>
            </View>
            {/* <View
              style={{
                marginTop: 20,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-end",
              }}
            >
              <View style={{ gap: 4 }}>
                <AppText style={{ color: "#666666" }}>
                  A 5 digit code has been sent to :{" "}
                </AppText>
                <AppText type={TWELVE}>purshottam@appinop</AppText>
              </View>
              <AppText
                type={THIRTEEN}
                style={{ textDecorationLine: "underline" }}
              >
                Change
              </AppText>
            </View>
            <View style={{marginTop: 20}}>
            <AppText weight={Poppins_SEMI_BOLD}>Enter Verification Code</AppText>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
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
                    //   onSubmitEditing={onSubmit}
                  />
                ))}
              </View>
              <View style={{ alignItems: "center", marginTop: 20 }}>
                <AppText style={{ color: "#666666" }}>00:05</AppText>
                <AppText>Resend</AppText>
              </View>
            </View>
            </View>
           
            <TouchableOpacity
              style={{
                width: "30%",
                height: 50,
                backgroundColor: "#0146AB",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 15,
                marginTop: 20,
              }}
            >
              <AppText color={WHITE} type={THIRTEEN}>
                Next
              </AppText>
            </TouchableOpacity> */}
          </View>
        </View>
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default ProfileVerificationScreen;

const styles = StyleSheet.create({
  // container: { backgroundColor: "#F1F1F1" },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    // marginTop: 20,
    width: "60%",
  },
  otpInput: {
    backgroundColor: "#fff",
    width: "18%",
    height: 50,
    borderRadius: 10,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "500",
    marginHorizontal: 5,
    color: "#000",
    borderWidth: 1,
    borderColor: "#EEEEEE",
  },
});
