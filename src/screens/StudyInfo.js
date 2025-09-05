import { TouchableOpacity, View, Keyboard } from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText, { BLACKOPACITY, Poppins_LIGHT, Poppins_REGULAR, SEMI_BOLD, THIRTEEN, TWENTY_FIVE, TWENTY_FOUR, WHITE } from "../common/AppText";
import ProgressBar from "../common/ProgressBar";
import { Input } from "../common/Input";
import FastImage from "react-native-fast-image";
import { backIcons } from "../helper/images";
import NavigationService from "../navigation/NavigationService";
import { colors } from "../theme/color";
import { LOCATION_INO_SCREEN, PROFESSION_INFO_SCREEN } from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";

const StudyInfo = ({route}) => {
  const {isFrom = ''} = route?.params || {};
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);
  const [collage,  setCollage] = useState('');
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  // Prefill from localProfile or userProfile
  useEffect(() => {
    if (localProfile?.education_details) {
      setCollage(localProfile.education_details);
    } else if (userProfile?.education_details) {
      setCollage(userProfile.education_details);
    }
  }, [localProfile, userProfile]);

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () => setKeyboardVisible(true));
    const hideSub = Keyboard.addListener("keyboardDidHide", () => setKeyboardVisible(false));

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
          education_details: collage,
        })
      );
      dispatch(createProfile({ education_details: collage}, 'editProfile'));
    } else {
      dispatch(
        setLocalProfile({
          ...localProfile,
          education_details: collage,
        })
      );
      NavigationService.navigate(LOCATION_INO_SCREEN);
    }
  };

  return (
    <AppSafeAreaView style={{ paddingHorizontal: 20 }}>
      <KeyBoardAware contentContainerStyle={{justifyContent: "space-between"}}>
      <View style={{marginTop: 30 }}>
      {isFrom !== "editProfile" && (
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <ProgressBar currentStep={4} totalSteps={19} isSkip={false}/>
           
              <AppText
                style={{ color: "#666666" }}
                onPress={() => NavigationService.navigate(LOCATION_INO_SCREEN)}
              >
                Skip
              </AppText>
           
          </View>
           )}
        <AppText type={TWENTY_FIVE} color={BLACKOPACITY} weight={Poppins_REGULAR} style={{ marginTop: 30 }}>
        Where Did You Study?
          </AppText>
        <Input
            placeholder={"Add a college of university"}
            containerStyle={{ borderWidth: 1, borderColor: "#F1F1F1" }}
            mainContainer={{width: "100%", marginBottom: 20, marginTop: 10}}
            value={collage}
            // onChangeText={(val) => setCollage(val)}
            onChangeText={(text) => {
              const filtered = text.replace(/[^a-zA-Z\s,]/g, "");
              setCollage(filtered);
            }}

          />
          
         <AppText style={{ color: "#666666"}} weight={Poppins_LIGHT} type={THIRTEEN}>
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

export default StudyInfo;
