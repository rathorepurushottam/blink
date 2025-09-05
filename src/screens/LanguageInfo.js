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
import CheckBox from "../common/CheckBox";
import { DATING_INTENSION_INFO_SCREEN } from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";

const LanguageInfo = ({route}) => {
  const {isFrom = ''} = route?.params || {};
  const [selected, setSelected] = useState([]);
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);

  const languages = [
    "English",
    "Spanish",
    "French",
    "German",
    "Chinese (Mandarin)",
    "Hindi",
    "Arabic",
    "Portuguese",
    "Perfer not to say",
  ];

  // Prefill
  useEffect(() => {
    const lp = localProfile?.spoken_language;
    const up = userProfile?.spoken_language;

    if (Array.isArray(lp)) {
      setSelected(lp);
    } else if (typeof lp === 'string' && lp.length > 0) {
      setSelected([lp]);
    }
    if (Array.isArray(up)) {
      setSelected(up);
    } else if (typeof up === 'string' && up.length > 0) {
      setSelected([up]);
    }
  }, [localProfile, userProfile]);

  const toggle = (value) => {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
    );
  };

  const handleSubmit = () => {
    if (isFrom === "editProfile") {
      dispatch(
        setLocalProfile({
          ...localProfile,
          spoken_language: selected,
        })
      );
      dispatch(createProfile({ spoken_language: selected}, 'editProfile'));
    } else {
      dispatch(
        setLocalProfile({
          ...localProfile,
          spoken_language: selected,
        })
      );
      NavigationService.navigate(DATING_INTENSION_INFO_SCREEN);
    }
  };


  return (
    <AppSafeAreaView style={{ paddingHorizontal: 20 }}>
      <KeyBoardAware contentContainerStyle={{justifyContent: "space-between"}}>
      <View style={{  marginTop: 30 }}>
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
                onPress={() => NavigationService.navigate(DATING_INTENSION_INFO_SCREEN)}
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
          What languages do you 
          speak?
            </AppText>
        
          </View>

        <View style={styles.card}>
          {languages.map((lang) => (
            <TouchableOpacity key={lang} style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 10
            }}
            onPress={() => toggle(lang)}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                {lang}
              </AppText>
              <CheckBox
                label=""
                selected={selected.includes(lang)}
                
              />
            </TouchableOpacity>
          ))}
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

export default LanguageInfo;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 20,
    borderRadius: 15,
    marginTop: 20,
    marginBottom: 15
  },
});
