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
  INTERESTED_GENDER_INFO_SCREEN,
  LIFESTYLE_INFO_SCREEN,
  RELATIONSHIP_TYPE_INFO_SCREEN,
  STUDY_INFO_SCREEN,
} from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";

const DatingIntensionInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const [selected, setSelected] = useState("");
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);

  useEffect(() => {
    if (localProfile?.dating_intentions) {
      setSelected(localProfile.dating_intentions);
    } else if (userProfile?.dating_intentions) {
      setSelected(userProfile.dating_intentions);
    }
  }, [localProfile, userProfile]);

  const handleSubmit = () => {
    if (isFrom === "editProfile") {
      dispatch(
        setLocalProfile({
          ...localProfile,
          dating_intentions: selected,
        })
      );
      dispatch(createProfile({ dating_intentions: selected }, "editProfile"));
    } else {
      dispatch(
        setLocalProfile({
          ...localProfile,
          dating_intentions: selected,
        })
      );
      // NavigationService.navigate(RELATIONSHIP_TYPE_INFO_SCREEN);
      NavigationService.navigate(LIFESTYLE_INFO_SCREEN);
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
              <ProgressBar currentStep={17} totalSteps={19} isSkip={false} />

              <AppText
                style={{ color: "#666666" }}
                onPress={() =>
                  NavigationService.navigate(LIFESTYLE_INFO_SCREEN)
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
              Your dating intentions
            </AppText>
          </View>

          <View style={styles.card}>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setSelected("Casual Dating")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Casual Dating
              </AppText>
              <RadioButton
                label="Casual Dating"
                value="Casual Dating"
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
              onPress={() => setSelected("Long-term Relationship")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Long-term Relationship
              </AppText>
              <RadioButton
                label="Long-term Relationship"
                value="Long-term Relationship"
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
              onPress={() => setSelected("Looking for Friends")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Looking for Friends
              </AppText>
              <RadioButton
                label="Looking for Friends"
                value="Looking for Friends"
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
              onPress={() => setSelected("Serious Relationship / Marriage")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Serious Relationship / Marriage
              </AppText>
              <RadioButton
                label="Serious Relationship / Marriage"
                value="Serious Relationship / Marriage"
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
              onPress={() => setSelected("Open to Anything")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Open to Anything
              </AppText>
              <RadioButton
                label="Open to Anything"
                value="Open to Anything"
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
              onPress={() => setSelected("Just Exploring")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Just Exploring
              </AppText>
              <RadioButton
                label="Just Exploring"
                value="Just Exploring"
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

export default DatingIntensionInfo;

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
