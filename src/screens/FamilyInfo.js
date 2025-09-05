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
import { STUDY_INFO_SCREEN } from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";

const FamilyInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);
  const [haveChildren, setHaveChildren] = useState("");
  const [familyPlan, setFamilyPlan] = useState("");
 
  // Prefill from localProfile else userProfile
  useEffect(() => {
    if (localProfile?.children_details) {
      setHaveChildren(localProfile?.children_details);
    } else if (userProfile?.children_details) {
      setHaveChildren(userProfile?.children_details);
    }
    if (localProfile?.family_plans) {
      setFamilyPlan(localProfile?.family_plans);
    } else if (userProfile?.family_plans) {
      setFamilyPlan(userProfile?.family_plans);
    }
  }, [localProfile, userProfile]);

  const handleSubmit = () => {
    if(isFrom === "editProfile"){
    const nextProfile = {
      ...localProfile,
      children_details: haveChildren,
      family_plans: familyPlan,
    };
    dispatch(setLocalProfile(nextProfile));
    dispatch(createProfile({ children_details: haveChildren, family_plans: familyPlan }, 'editProfile'));
    } else {const nextProfile = {
      ...localProfile,
      children_details: haveChildren,
      family_plans: familyPlan,
    };
    dispatch(setLocalProfile(nextProfile));
    NavigationService.navigate(STUDY_INFO_SCREEN);
    }
  };
  return (
    <AppSafeAreaView style={{ paddingHorizontal: 20 }}>
      <KeyBoardAware
        contentContainerStyle={{ justifyContent: "space-between" }}
      >
        <View style={{marginTop: 30 }}>
        {isFrom !== "editProfile" && (
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <ProgressBar currentStep={3} totalSteps={19} isSkip={false}/>
           
              <AppText
                style={{ color: "#666666" }}
                onPress={() => NavigationService.navigate(STUDY_INFO_SCREEN)}
              >
                Skip
              </AppText>
           
          </View>
           )}

          <AppText type={TWENTY_FIVE} color={BLACKOPACITY} weight={Poppins_REGULAR} style={{ marginTop: 30 }}>
          Family
          </AppText>
          <View style={styles.card}>
            <AppText
              type={FIFTEEN}

              style={{ marginBottom: 10 }}
            >
              Do you have Children?
            </AppText>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setHaveChildren("Don’t have Children")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Don’t have Children
              </AppText>
              <RadioButton
                label="Don’t have Children"
                value="Don’t have Children"
                selected={haveChildren}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setHaveChildren("Have Children")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Have Children
              </AppText>
              <RadioButton
                label="Have Children"
                value="Have Children"
                selected={haveChildren}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setHaveChildren("Prefer not to say")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Prefer not to say
              </AppText>
              <RadioButton
                label="Prefer not to say"
                value="Prefer not to say"
                selected={haveChildren}
               
              />
            </TouchableOpacity>
          </View>

          <View style={[styles.card, { marginVertical: 20 }]}>
            <AppText
              type={FIFTEEN}
              style={{ marginBottom: 10 }}
            >
              What are family plans?
            </AppText>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setFamilyPlan("Don’t want children")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Don’t want children
              </AppText>
              <RadioButton
                label="Don’t want children"
                value="Don’t want children"
                selected={familyPlan}
                
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setFamilyPlan("Want Children")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Want Children
              </AppText>
              <RadioButton
                label="Want Children"
                value="Want Children"
                selected={familyPlan}
               
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setFamilyPlan("Open to Children")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Open to Children
              </AppText>
              <RadioButton
                label="Open to Children"
                value="Open to Children"
                selected={familyPlan}
               
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setFamilyPlan("Not Sure")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Not Sure
              </AppText>
              <RadioButton
                label="Not Sure"
                value="Not Sure"
                selected={familyPlan}
                
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setFamilyPlan("Prefer not to say")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Prefer not to say
              </AppText>
              <RadioButton
                label="Prefer not to say"
                value="Prefer not to say"
                selected={familyPlan}
                
              />
            </TouchableOpacity>
          </View>
          <AppText style={{ color: "#666666"}} weight={Poppins_LIGHT} type={THIRTEEN}>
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

export default FamilyInfo;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 20,
    borderRadius: 15,
    marginTop: 20
  },
});
