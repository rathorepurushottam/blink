import { StyleSheet, TouchableOpacity, View } from "react-native";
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
import { colors } from "../theme/color";
import FastImage from "react-native-fast-image";
import { backIcons } from "../helper/images";
import NavigationService from "../navigation/NavigationService";
import { useEffect, useState } from "react";
import RadioButton from "../common/RadioButton";
import {
  HOMETOWN_INFO_SCREEN,
  INTERESTED_GENDER_INFO_SCREEN,
  STUDY_INFO_SCREEN,
} from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";

const ReligionInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const [selected, setSelected] = useState("Woman");
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);

  // Prefill from localProfile or userProfile
  useEffect(() => {
    if (localProfile?.religion) {
      setSelected(localProfile.religion);
    } else if (userProfile?.religion) {
      setSelected(userProfile.religion);
    }
  }, [localProfile, userProfile]);

  const handleSubmit = () => {
    if (isFrom === "editProfile") {
      dispatch(
        setLocalProfile({
          ...localProfile,
          religion: selected,
        })
      );
      dispatch(createProfile({ religion: selected }, "editProfile"));
    } else {
      dispatch(
        setLocalProfile({
          ...localProfile,
          religion: selected,
        })
      );
      NavigationService.navigate(HOMETOWN_INFO_SCREEN);
    }
  };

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
              <ProgressBar currentStep={15} totalSteps={19} isSkip={false} />

              <AppText
                style={{ color: "#666666" }}
                onPress={() => NavigationService.navigate(HOMETOWN_INFO_SCREEN)}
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
              Your religious affiliation
            </AppText>
          </View>

          <View style={styles.card}>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setSelected("Christian")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Christian
              </AppText>
              <RadioButton
                label="Christian"
                value="Christian"
                selected={selected}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 10,
              }}
              onPress={() => setSelected("Muslim")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Muslim
              </AppText>
              <RadioButton label="Muslim" value="Muslim" selected={selected} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 10,
              }}
              onPress={() => setSelected("Jewish")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Jewish
              </AppText>
              <RadioButton label="Jewish" value="Jewish" selected={selected} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 10,
              }}
              onPress={() => setSelected("Hindu")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Hindu
              </AppText>
              <RadioButton label="Hindu" value="Hindu" selected={selected} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 10,
              }}
              onPress={() => setSelected("Buddhist")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Buddhist
              </AppText>
              <RadioButton
                label="Buddhist"
                value="Buddhist"
                selected={selected}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 10,
              }}
              onPress={() => setSelected("Spiritual, but not religious")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Spiritual, but not religious
              </AppText>
              <RadioButton
                label="Spiritual, but not religious"
                value="Spiritual, but not religious"
                selected={selected}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 10,
              }}
              onPress={() => setSelected("Agnostic")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Agnostic
              </AppText>
              <RadioButton
                label="Agnostic"
                value="Agnostic"
                selected={selected}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 10,
              }}
              onPress={() => setSelected("Atheist")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Atheist
              </AppText>
              <RadioButton
                label="Atheist"
                value="Atheist"
                selected={selected}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 10,
              }}
              onPress={() => setSelected("Perfer not to say")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Perfer not to say
              </AppText>
              <RadioButton
                label="Perfer not to say"
                value="Perfer not to say"
                selected={selected}
              />
            </TouchableOpacity>
          </View>
          <AppText
            style={{ color: "#666666" }}
            weight={Poppins_LIGHT}
            type={THIRTEEN}
          >
            This detail will appear on your public profile.
          </AppText>
        </View>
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
              // alignSelf: "flex-end",
              // margin: 20,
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
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default ReligionInfo;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 20,
    borderRadius: 15,
    marginTop: 20,
    marginBottom: 15,
  },
});
