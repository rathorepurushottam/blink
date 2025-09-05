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
  LOOKING_TO_MEET_INFO_SCREEN,
  RELIGION_INFO_SCREEN,
  STUDY_INFO_SCREEN,
} from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";
import { toastAlert } from "../helper/utility";

const InterestedGenderInfo = ({ route }) => {
  const dispatch = useDispatch();
  const { isFrom = "" } = route?.params || {};
  const [selected, setSelected] = useState("");
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);

  // Prefill from localProfile or userProfile
  useEffect(() => {
    if (localProfile?.sexualOrientation) {
      setSelected(localProfile.sexualOrientation);
    } else if (userProfile?.sexualOrientation) {
      setSelected(userProfile.sexualOrientation);
    }
  }, [localProfile, userProfile]);

  const handleSubmit = () => {
    if (!selected) {
      toastAlert.showToastError("Please select an option");
      return;
    }
    if (isFrom === "editProfile") {
      dispatch(
        setLocalProfile({
          ...localProfile,
          sexualOrientation: selected,
        })
      );
      dispatch(createProfile({ sexualOrientation: selected }, "editProfile"));
    } else {
      dispatch(
        setLocalProfile({
          ...localProfile,
          sexualOrientation: selected,
        })
      );
      NavigationService.navigate(LOOKING_TO_MEET_INFO_SCREEN);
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
              <ProgressBar currentStep={13} totalSteps={19} isSkip={true} />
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
              Who Are You Into?*
            </AppText>
          </View>

          <View style={styles.card}>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setSelected("Straight / Heterosexual")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Straight / Heterosexual
              </AppText>
              <RadioButton
                label="Straight / Heterosexual"
                value="Straight / Heterosexual"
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
              onPress={() => setSelected("Gay")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Gay
              </AppText>
              <RadioButton label="Gay" value="Gay" selected={selected} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 10,
              }}
              onPress={() => setSelected("Lesbian")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Lesbian
              </AppText>
              <RadioButton
                label="Lesbian"
                value="Lesbian"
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
              onPress={() => setSelected("Bisexual")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Bisexual
              </AppText>
              <RadioButton
                label="Bisexual"
                value="Bisexual"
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
              onPress={() => setSelected("Pansexual")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Pansexual
              </AppText>
              <RadioButton
                label="Pansexual"
                value="Pansexual"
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
              onPress={() => setSelected("Asexual")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Asexual
              </AppText>
              <RadioButton
                label="Asexual"
                value="Asexual"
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
              onPress={() => setSelected("Queer")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Queer
              </AppText>
              <RadioButton
                label="Queer"
                value="Queer"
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
              onPress={() => setSelected("Perfer to Self-describe")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Perfer to Self-describe
              </AppText>
              <RadioButton
                label="Perfer to Self-describe"
                value="Perfer to Self-describe"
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

export default InterestedGenderInfo;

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
