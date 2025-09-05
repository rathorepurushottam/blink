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
import { ETHINCITY_INFO_SCREEN, STUDY_INFO_SCREEN } from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";

const EducationInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const [selected, setSelected] = useState("");
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);

  // Prefill from localProfile or userProfile
  useEffect(() => {
    if (localProfile?.highest_education) {
      setSelected(localProfile.highest_education);
    } else if (userProfile?.highest_education) {
      setSelected(userProfile.highest_education);
    }
  }, [localProfile, userProfile]);

  const handleSubmit = () => {
    if (isFrom === "editProfile") {
      dispatch(
        setLocalProfile({
          ...localProfile,
          highest_education: selected,
        })
      );
      dispatch(createProfile({ highest_education: selected }, "editProfile"));
    } else {
      dispatch(
        setLocalProfile({
          ...localProfile,
          highest_education: selected,
        })
      );
      NavigationService.navigate(ETHINCITY_INFO_SCREEN);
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
              <ProgressBar currentStep={7} totalSteps={19} isSkip={false} />

              <AppText
                style={{ color: "#666666" }}
                onPress={() =>
                  NavigationService.navigate(ETHINCITY_INFO_SCREEN)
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
              Highest level of education
            </AppText>
          </View>

          <View style={styles.card}>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setSelected("High School or Equivalent")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                High School or Equivalent
              </AppText>
              <RadioButton
                label="High School or Equivalent"
                value="High School or Equivalent"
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
              onPress={() => setSelected("Some College")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Some College
              </AppText>
              <RadioButton
                label="Some College"
                value="Some College"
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
              onPress={() => setSelected("Associate's Degree")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Associate's Degree
              </AppText>
              <RadioButton
                label="Associate's Degree"
                value="Associate's Degree"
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
              onPress={() => setSelected("Bachelor's Degree")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Bachelor's Degree
              </AppText>
              <RadioButton
                label="Bachelor's Degree"
                value="Bachelor's Degree"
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
              onPress={() => setSelected("Master's Degree")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Master's Degree
              </AppText>
              <RadioButton
                label="Master's Degree"
                value="Master's Degree"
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
              onPress={() => setSelected("Doctoral Degree")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Doctoral Degree (PhD, MD, etc.)
              </AppText>
              <RadioButton
                label="Doctoral Degree"
                value="Doctoral Degree"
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
              onPress={() => setSelected("Vocotional School")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Trade or Vocotional School
              </AppText>
              <RadioButton
                label="Vocotional School"
                value="Vocotional School"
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
              onPress={() => setSelected("Prefer not to say")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Prefer not to say
              </AppText>
              <RadioButton
                label="Prefer not to say"
                value="Prefer not to say"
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

export default EducationInfo;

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
