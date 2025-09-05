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
  STUDY_INFO_SCREEN,
} from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";
import { toastAlert } from "../helper/utility";
const GenderInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const [selected, setSelected] = useState("");
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);

  // Prefill from localProfile or userProfile
  useEffect(() => {
    if (localProfile?.genderIdentity) {
      setSelected(localProfile.genderIdentity);
    } else if (userProfile?.genderIdentity) {
      setSelected(userProfile.genderIdentity);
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
          genderIdentity: selected,
          gender: selected,
        })
      );
      dispatch(
        createProfile(
          { genderIdentity: selected, gender: selected },
          "editProfile"
        )
      );
    } else {
      dispatch(
        setLocalProfile({
          ...localProfile,
          genderIdentity: selected,
          gender: selected,
        })
      );
      NavigationService.navigate(INTERESTED_GENDER_INFO_SCREEN);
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
             <ProgressBar currentStep={12} totalSteps={19} isSkip={true} />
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
              How Do You Identify?*
            </AppText>
          </View>

          <View style={styles.card}>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setSelected("female")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Female
              </AppText>
              <RadioButton
                label="Female"
                value="female"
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
              onPress={() => setSelected('male')}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Male
              </AppText>
              <RadioButton
                label="Male"
                value="male"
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
              onPress={() => setSelected('Non-binary')}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Non-binary
              </AppText>
              <RadioButton
                label="Non-binary"
                value="Non-binary"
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
              onPress={() => setSelected("Trans Woman")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Trans Woman
              </AppText>
              <RadioButton
                label="Trans Woman"
                value="Trans Woman"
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
              onPress={() => setSelected("Trans Man")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Trans Man
              </AppText>
              <RadioButton
                label="Trans Man"
                value="Trans Man"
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

export default GenderInfo;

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
