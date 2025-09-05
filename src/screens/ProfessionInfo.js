import { Keyboard, StyleSheet, TouchableOpacity, View } from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText, {
  BLACKOPACITY,
  EIGHTEEN,
  FIFTEEN,
  FORTEEN,
  Poppins_LIGHT,
  Poppins_REGULAR,
  Poppins_SEMI_BOLD,
  SEMI_BOLD,
  SIXTEEN,
  THIRTEEN,
  TWENTY_FIVE,
  TWENTY_FOUR,
  WHITE,
} from "../common/AppText";
import ProgressBar from "../common/ProgressBar";
import { Input } from "../common/Input";
import FastImage from "react-native-fast-image";
import { backIcons } from "../helper/images";
import NavigationService from "../navigation/NavigationService";
import { colors } from "../theme/color";
import { EDUCATION_INFO_SCREEN } from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";

const ProfessionInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);
  const [workplace, setWorkplace] = useState("");
  const [position, setPosition] = useState("");
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  // Prefill from localProfile or userProfile
  useEffect(() => {
    if (localProfile?.user_workplace && localProfile?.role_at_workplace) {
      setWorkplace(localProfile?.user_workplace || "");
      setPosition(localProfile?.role_at_workplace || "");
    } else if (userProfile) {
      setWorkplace(userProfile?.user_workplace || "");
      setPosition(userProfile?.role_at_workplace || "");
    }
  }, [localProfile, userProfile]);

  // 🔹 Keyboard show/hide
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

  const handleSubmit = () => {
    if (isFrom === "editProfile") {
      dispatch(
        setLocalProfile({
          ...localProfile,
          user_workplace: workplace,
          role_at_workplace: position,
        })
      );
      dispatch(
        createProfile(
          { user_workplace: workplace, role_at_workplace: position },
          "editProfile"
        )
      );
    } else {
      dispatch(
        setLocalProfile({
          ...localProfile,
          user_workplace: workplace,
          role_at_workplace: position,
        })
      );
      NavigationService.navigate(EDUCATION_INFO_SCREEN);
    }
  };

  console.log(localProfile, "localProfile?.user_workplacee");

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
              <ProgressBar currentStep={6} totalSteps={19} isSkip={false} />

              <AppText
                style={{ color: "#666666" }}
                onPress={() =>
                  NavigationService.navigate(EDUCATION_INFO_SCREEN)
                }
              >
                Skip
              </AppText>
            </View>
          )}
          <View
            style={{
              width: "100%",
              marginTop: 30,
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <AppText
              type={TWENTY_FIVE}
              color={BLACKOPACITY}
              weight={Poppins_REGULAR}
            >
              Profession
            </AppText>
          </View>
          <View style={styles.card}>
            <AppText type={FIFTEEN}>What is your workplace?</AppText>
            <Input
              placeholder={"Name of Workplace"}
              containerStyle={{ borderWidth: 1, borderColor: "#F1F1F1" }}
              value={workplace}
              onChangeText={(val) => {
                const clean = val.replace(/[^a-zA-Z\s]/g, "");
                setWorkplace(clean);
              }}
            />
          </View>
          <View style={[styles.card, { marginVertical: 20 }]}>
            <AppText type={FIFTEEN}>Your role at work</AppText>
            <Input
              placeholder={"Your role or position"}
              containerStyle={{ borderWidth: 1, borderColor: "#F1F1F1" }}
              value={position}
              onChangeText={(val) => {
                const clean = val.replace(/[^a-zA-Z\s]/g, "");
                setPosition(clean);
              }}
            />
          </View>

          <AppText
            style={{ color: "#666666" }}
            weight={Poppins_LIGHT}
            type={THIRTEEN}
          >
            This detail will appear on your public profile.
          </AppText>
        </View>
        {!isKeyboardVisible && (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: "100%",
              marginBottom: "10%",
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
    </AppSafeAreaView>
  );
};

export default ProfessionInfo;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 20,
    borderRadius: 15,
    marginTop: 20,
  },
});
