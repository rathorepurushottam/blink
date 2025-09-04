import {
  Alert,
  PermissionsAndroid,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText, {
  BLACKOPACITY,
  Poppins_LIGHT,
  Poppins_REGULAR,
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
import {
  backIcons,
  bisexualGenderIcon,
  femaleGenderIcon,
  gayGenderIcon,
  lesbianGenderIcon,
  maleGenderIcon,
} from "../helper/images";
import NavigationService from "../navigation/NavigationService";
import { colors } from "../theme/color";
import {
  POLITICAL_INFO_SCREEN,
  PROFESSION_INFO_SCREEN,
  RELIGION_INFO_SCREEN,
} from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";
import { toastAlert } from "../helper/utility";

const LookingToMeetInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const dispatch = useDispatch();
  const [lookingGender, setLookingGender] = useState("");
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);

  // Prefill from localProfile or userProfile
  useEffect(() => {
    if (localProfile?.lookingFor) {
      setLookingGender(localProfile.lookingFor);
    } else if (userProfile?.lookingFor) {
      setLookingGender(userProfile.lookingFor);
    }
  }, [localProfile, userProfile]);

  const handleSubmit = () => {
    if (!lookingGender) {
      toastAlert.showToastError('Please select the gender');
      return;
    }
    if (isFrom === "editProfile") {
      dispatch(
        setLocalProfile({
          ...localProfile,
          lookingFor: lookingGender,
        })
      );
      dispatch(createProfile({ lookingFor: lookingGender }, 'editProfile'));
    } else {
      dispatch(
        setLocalProfile({
          ...localProfile,
          lookingFor: lookingGender,
        })
      );
      NavigationService.navigate(RELIGION_INFO_SCREEN);
    }
  };

  return (
    <AppSafeAreaView style={{paddingHorizontal: 20}}>
      <KeyBoardAware contentContainerStyle={{justifyContent: "space-between"}}>
        <View style={{marginTop: 30 }}>
        {isFrom !== "editProfile" && (
          <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <ProgressBar currentStep={14} totalSteps={19} isSkip={true} />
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
            Looking to Meet…*
            </AppText>
            <AppText
              type={THIRTEEN}
              color={BLACKOPACITY}
              weight={Poppins_REGULAR}
            >
           We ask this to help match you better and personalize your experience.
            </AppText>
          </View>
          <View
            style={{
              marginVertical: 20,
              width: "100%",
             
              gap: 10,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <TouchableOpacity
                style={[
                  styles.genderCard,
                  lookingGender === "Man" && styles.selectedCard,
                ]}
                onPress={() => setLookingGender("Man")}
              >
                <FastImage
                  source={maleGenderIcon}
                  style={{ width: 20, height: 20 }}
                  resizeMode="contain"
                />
                <AppText type={SIXTEEN} weight={Poppins_REGULAR}>
                  Man
                </AppText>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.genderCard,
                  lookingGender === "Woman" && styles.selectedCard,
                ]}
                onPress={() => setLookingGender("Woman")}
              >
                <FastImage
                  source={femaleGenderIcon}
                  style={{ width: 20, height: 20 }}
                  resizeMode="contain"
                />
                <AppText type={SIXTEEN} weight={Poppins_REGULAR}>
                  Woman
                </AppText>
              </TouchableOpacity>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <TouchableOpacity
                style={[
                  styles.genderCard,
                  lookingGender === "Gay" && styles.selectedCard,
                ]}
                onPress={() => setLookingGender("Gay")}
              >
                <FastImage
                  source={gayGenderIcon}
                  style={{ width: 30, height: 30 }}
                  resizeMode="contain"
                />
                <AppText type={SIXTEEN} weight={Poppins_REGULAR}>
                  Gay
                </AppText>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.genderCard,
                  lookingGender === "Lesbian" && styles.selectedCard,
                ]}
                onPress={() => setLookingGender("Lesbian")}
              >
                <FastImage
                  source={lesbianGenderIcon}
                  style={{ width: 20, height: 20 }}
                  resizeMode="contain"
                />
                <AppText type={SIXTEEN} weight={Poppins_REGULAR}>
                  Lesbian
                </AppText>
              </TouchableOpacity>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <TouchableOpacity
                style={[
                  styles.genderCard,
                  lookingGender === "Bisexual" && styles.selectedCard,
                ]}
                onPress={() => setLookingGender("Bisexual")}
              >
                <FastImage
                  source={bisexualGenderIcon}
                  style={{ width: 25, height: 25 }}
                  resizeMode="contain"
                />
                <AppText type={SIXTEEN} weight={Poppins_REGULAR}>
                  Bisexual
                </AppText>
              </TouchableOpacity>
            </View>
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

export default LookingToMeetInfo;

const styles = StyleSheet.create({
  genderCard: {
    backgroundColor: colors.white,
    width: "46%",
    height: 150,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    borderRadius: 15,
  },
  selectedCard: {
    borderWidth: 3,
    borderColor: "#471749",
  },
});
