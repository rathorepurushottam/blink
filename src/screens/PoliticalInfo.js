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
  LANGUAGE_INFO_SCREEN,
  STUDY_INFO_SCREEN,
} from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";

const PoliticalInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const [selected, setSelected] = useState("");
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);

  useEffect(() => {
    if (localProfile?.political_affiliation) {
      setSelected(localProfile.political_affiliation);
    } else if (userProfile?.political_affiliation) {
      setSelected(userProfile.political_affiliation);
    }
  }, [localProfile, userProfile]);

  const handleSubmit = () => {
    if (isFrom === "editProfile") {
      dispatch(
        setLocalProfile({
          ...localProfile,
          political_affiliation: selected,
        })
      );
      dispatch(
        createProfile({ political_affiliation: selected }, "editProfile")
      );
    } else {
      dispatch(
        setLocalProfile({
          ...localProfile,
          political_affiliation: selected,
        })
      );
      NavigationService.navigate(LANGUAGE_INFO_SCREEN);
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
              <ProgressBar currentStep={16} totalSteps={19} isSkip={false} />

              <AppText
                style={{ color: "#666666" }}
                onPress={() => NavigationService.navigate(LANGUAGE_INFO_SCREEN)}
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
              Your political affiliation
            </AppText>
          </View>

          <View style={styles.card}>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setSelected("Liberal / Progressive")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Liberal / Progressive
              </AppText>
              <RadioButton
                label="Liberal / Progressive"
                value="Liberal / Progressive"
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
              onPress={() => setSelected("Conservative")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Conservative
              </AppText>
              <RadioButton
                label="Conservative"
                value="Conservative"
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
              onPress={() => setSelected("Moderate / Centrist")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Moderate / Centrist
              </AppText>
              <RadioButton
                label="Moderate / Centrist"
                value="Moderate / Centrist"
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
              onPress={() => setSelected("Libertarian")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Libertarian
              </AppText>
              <RadioButton
                label="Libertarian"
                value="Libertarian"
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
              onPress={() => setSelected("Socialist")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Socialist
              </AppText>
              <RadioButton
                label="Socialist"
                value="Socialist"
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
              onPress={() => setSelected("Independent")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Independent
              </AppText>
              <RadioButton
                label="Independent"
                value="Independent"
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
              onPress={() => setSelected("Green / Environmentalist")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Green / Environmentalist
              </AppText>
              <RadioButton
                label="Green / Environmentalist"
                value="Green / Environmentalist"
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
                setSelected("Apathetic / Not Interested in Politics")
              }
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Apathetic / Not Interested in Politics
              </AppText>
              <RadioButton
                label="Apathetic / Not Interested in Politics"
                value="Apathetic / Not Interested in Politics"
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

export default PoliticalInfo;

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
