import { Keyboard, StyleSheet, TouchableOpacity, View } from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText, {
  BLACKOPACITY,
  EIGHTEEN,
  FIFTEEN,
  FORTEEN,
  Poppins_LIGHT,
  Poppins_MEDIUM,
  Poppins_REGULAR,
  Poppins_SEMI_BOLD,
  SEMI_BOLD,
  SIXTEEN,
  TWENTY_FIVE,
  TWENTY_FOUR,
  WHITE,
} from "../common/AppText";
import ProgressBar from "../common/ProgressBar";
import { Input } from "../common/Input";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { colors } from "../theme/color";
import FastImage from "react-native-fast-image";
import { backIcons } from "../helper/images";
import NavigationService from "../navigation/NavigationService";
import { FAMILY_INFO_SCREEN } from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import KeyBoardAware from "../common/KeyBoardAware";
import moment from "moment";
import { inputHeight, universalPaddingHorizontal } from "../theme/dimens";
import { setLocalProfile, setLoading } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";
import { toastAlert } from "../helper/utility";

const BasicInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [feet, setFeet] = useState("");
  const [inch, setInch] = useState("");
  const [isDatePickerVisible, serIsDatePickerVisible] = useState(false);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      dispatch(setLoading(false));
    }, [dispatch])
  );

  // Prefill from localProfile first, else userProfile (per-field fallback)
  useEffect(() => {
    const lp = localProfile || {};
    const up = userProfile || {};

    const first = lp.first_name ?? up.first_name ?? "";
    const last = lp.last_name ?? up.last_name ?? "";
    const dobRaw = lp.date_of_birth ?? up.date_of_birth ?? "";
    const heightRaw = lp.user_height ?? up.user_height ?? "";

    setFirstName(first);
    setLastName(last);
    setDob(dobRaw ? moment(dobRaw).format("DD-MM-YYYY") : "");

    if (heightRaw) {
      const parts = String(heightRaw).trim().split(/\s+/);
      setFeet(parts[0] || "");
      setInch(parts[1] || "");
    } else {
      setFeet("");
      setInch("");
    }
  }, [localProfile, userProfile]);

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () =>
      setKeyboardVisible(true)
    );
    const hideSub = Keyboard.addListener("keyboardDidHide", () =>
      setKeyboardVisible(false)
    );

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const hideDatePicker = () => {
    serIsDatePickerVisible(false);
  };
  const showDatePicker = () => {
    serIsDatePickerVisible(true);
  };
  const handleConfirm = (date) => {
    setDob(moment(date).format("DD-MM-YYYY"));
    hideDatePicker();
  };

  const handleSubmit = () => {
    if (!firstName || !lastName || !dob || !feet || !inch) {
      toastAlert.showToastError("Pleaser Enter All the Details!");
      return;
    }
    if (isFrom === "editProfile") {
      const nextProfile = {
        ...localProfile,
        first_name: firstName,
        last_name: lastName,
        date_of_birth: dob,
        user_height: `${feet} ${inch}`,
      };
      dispatch(setLocalProfile(nextProfile));
      dispatch(
        createProfile(
          {
            first_name: firstName,
            last_name: lastName,
            date_of_birth: dob,
            user_height: `${feet} ${inch}`,
          },
          "editProfile"
        )
      );
    } else {
      const nextProfile = {
        ...localProfile,
        first_name: firstName,
        last_name: lastName,
        date_of_birth: dob,
        user_height: `${feet} ${inch}`,
      };
      dispatch(setLocalProfile(nextProfile));
      NavigationService.navigate(FAMILY_INFO_SCREEN);
    }
  };

  console.log(localProfile, "localProfile");
  return (
    <AppSafeAreaView style={{ paddingHorizontal: 20 }}>
      <KeyBoardAware
        contentContainerStyle={{ justifyContent: "space-between" }}
      >
        <View style={{ marginTop: 30 }}>
          {isFrom !== "editProfile" && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <ProgressBar currentStep={2} totalSteps={19} isSkip={true} />
            </View>
          )}

          <AppText
            type={TWENTY_FIVE}
            color={BLACKOPACITY}
            weight={Poppins_REGULAR}
            style={{ marginTop: 30 }}
          >
            Profile*
          </AppText>

          <View style={styles.card}>
            <AppText type={FIFTEEN} weight={Poppins_MEDIUM}>
              Name you go by
            </AppText>
            <Input
              placeholder={"First Name (Required)"}
              containerStyle={{ borderWidth: 1, borderColor: "#F1F1F1" }}
              value={firstName}
              // onChangeText={(val) => setFirstName(val)}
              onChangeText={(text) => {
                const filtered = text.replace(/[^a-zA-Z\s,]/g, "");
                setFirstName(filtered);
              }}
            />
            <Input
              placeholder={"Last Name"}
              containerStyle={{ borderWidth: 1, borderColor: "#F1F1F1" }}
              value={lastName}
              onChangeText={(text) => {
                const filtered = text.replace(/[^a-zA-Z\s,]/g, "");
                setLastName(filtered);
              }}
            />
          </View>
          <View style={[styles.card, { marginVertical: 20 }]}>
            <AppText type={FIFTEEN} weight={Poppins_MEDIUM}>
              When were you born?
            </AppText>
            <TouchableOpacity style={styles.container} onPress={showDatePicker}>
              <AppText
                style={{ color: dob ? colors.black : "#979797" }}
                type={FORTEEN}
              >
                {dob ? dob : "DD / MM / YYYY"}
              </AppText>
            </TouchableOpacity>
          </View>
          <View style={[styles.card, { marginVertical: 20 }]}>
            <AppText type={FIFTEEN} weight={Poppins_MEDIUM}>
              How tall are you?
            </AppText>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Input
                placeholder={"5 ft"}
                containerStyle={{ borderWidth: 1, borderColor: "#F1F1F1" }}
                mainContainer={{ width: "47%" }}
                value={feet}
                keyboardType="numeric"
                // onChangeText={(val) => setFeet(val)}
                onChangeText={(text) => {
                  // allow only digits
                  const filtered = text.replace(/[^0-9]/g, "");
                  setFeet(filtered);
                }}
                maxLength={1}
              />
              <Input
                placeholder={"6 Inch"}
                containerStyle={{ borderWidth: 1, borderColor: "#F1F1F1" }}
                mainContainer={{ width: "47%" }}
                value={inch}
                keyboardType="numeric"
                onChangeText={(text) => {
                  // allow only digits
                  const filtered = text.replace(/[^0-9]/g, "");
                  setInch(filtered);
                }}
                maxLength={2}
              />
            </View>
          </View>
        </View>

        {!isKeyboardVisible && (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: "100%",
              marginVertical: "10%",
            }}
          >
            <TouchableOpacity
              style={{
                width: 50,
                height: 50,
                backgroundColor: colors.white,
                borderRadius: 50,
                alignItems: "center",
                justifyContent: "center",
              }}
              onPress={() => NavigationService.goBack()}
            >
              <FastImage
                source={backIcons}
                resizeMode="contain"
                style={{
                  width: 20,
                  height: 20,
                  transform: [{ rotateX: "180deg" }, { rotateY: "3rad" }],
                }}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                width: 50,
                height: 50,
                backgroundColor: colors.white,
                borderRadius: 50,
                alignItems: "center",
                justifyContent: "center",
              }}
              onPress={handleSubmit}
            >
              <FastImage
                source={backIcons}
                resizeMode="contain"
                style={{ width: 20, height: 20 }}
              />
            </TouchableOpacity>
          </View>
        )}
      </KeyBoardAware>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
        maximumDate={moment().subtract(21, "years").toDate()}
      />
    </AppSafeAreaView>
  );
};

export default BasicInfo;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 20,
    borderRadius: 15,
    marginTop: 20,
  },
  container: {
    marginTop: 15,
    height: inputHeight,
    borderWidth: 1,
    borderColor: "#F1F1F1",
    borderRadius: 15,
    paddingHorizontal: universalPaddingHorizontal,
    backgroundColor: colors.white,
    flexDirection: "row",
    alignItems: "center",
  },
});
