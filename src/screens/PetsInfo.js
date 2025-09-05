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
  HOBBIES_INFO_SCREEN,
  PRONOUNS_INFO_SCREEN,
  STUDY_INFO_SCREEN,
} from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import { setLocalProfile } from "../slices/authSlice";
import KeyBoardAware from "../common/KeyBoardAware";

const PetsInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const dispatch = useDispatch();
  const [selected, setSelected] = useState("");
  const localProfile = useSelector((state) => state.auth.localProfile);

  useEffect(() => {
    if (localProfile?.has_pets) {
      setSelected(localProfile.has_pets);
    }
  }, [localProfile]);

  const handleSubmit = () => {
    dispatch(
      setLocalProfile({
        ...localProfile,
        has_pets: selected,
      })
    );
    NavigationService.navigate(HOBBIES_INFO_SCREEN);
  };
  return (
    <AppSafeAreaView style={{ paddingHorizontal: 20 }}>
      <KeyBoardAware
        contentContainerStyle={{ justifyContent: "space-between" }}
      >
        <View style={{ marginTop: 30 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <ProgressBar currentStep={9} totalSteps={19} isSkip={false} />
            {isFrom !== "editProfile" && (
              <AppText
                style={{ color: "#666666" }}
                onPress={() => NavigationService.navigate(HOBBIES_INFO_SCREEN)}
              >
                Skip
              </AppText>
            )}
          </View>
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
              Do You Have Any Pets?
            </AppText>
          </View>

          <View style={styles.card}>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setSelected("Yes I have a dog")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Yes I have a dog
              </AppText>
              <RadioButton
                label="Yes I have a dog"
                value="Yes I have a dog"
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
              onPress={() => setSelected("Yes I have a cat")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Yes I have a cat
              </AppText>
              <RadioButton
                label="Yes I have a cat"
                value="Yes I have a cat"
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
              onPress={() => setSelected("Yes I have other pets")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Yes I have other pets
              </AppText>
              <RadioButton
                label="Yes I have other pets"
                value="Yes I have other pets"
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
              onPress={() => setSelected("No, but I like pets")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                No, but I like pets
              </AppText>
              <RadioButton
                label="No, but I like pets"
                value="No, but I like pets"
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
              onPress={() =>
                setSelected("No, and I perfer not to be around pets")
              }
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                No, and I perfer not to be around pets
              </AppText>
              <RadioButton
                label="No, and I perfer not to be around pets"
                value="No, and I perfer not to be around pets"
                selected={selected}
                onPress={setSelected}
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
            marginTop: "10%",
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
              // alignSelf: "flex-end",
              // margin: 20,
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

export default PetsInfo;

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
