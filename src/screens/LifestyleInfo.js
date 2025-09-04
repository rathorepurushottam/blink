import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import ProgressBar from "../common/ProgressBar";
import AppText, { BLACKOPACITY, FIFTEEN, Poppins_LIGHT, Poppins_MEDIUM, Poppins_REGULAR, SEMI_BOLD, THIRTEEN, TWENTY_FIVE, WHITE } from "../common/AppText";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";
import { backIcons } from "../helper/images";
import { RELATIONSHIP_TYPE_INFO_SCREEN } from "../navigation/routes";
import FastImage from "react-native-fast-image";
import AppSafeAreaView from "../common/AppSafeAreaView";
import KeyBoardAware from "../common/KeyBoardAware";
import { useDispatch, useSelector } from "react-redux";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";

export default function LifestyleHabitsScreen({ route }) {
  const { isFrom = "" } = route?.params || {};
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);
  const options = [
    "Yes, regularly",
    "Occasionally / Socially",
    "No, but I used to",
    "No, never",
    "Prefer not to say",
  ];

  const [smokeTobacco, setSmokeTobacco] = useState("");
  const [drinkAlcohol, setDrinkAlcohol] = useState("");
  const [smokeWeed, setSmokeWeed] = useState("");
  const [useDrugs, setUseDrugs] = useState("");

  // Prefill from localProfile else userProfile
  useEffect(() => {
    if (localProfile?.smoke_habits) {
      setSmokeTobacco(localProfile?.smoke_habits);
    } else if (userProfile?.smoke_habits) {
      setSmokeTobacco(userProfile?.smoke_habits);
    }
    if (localProfile?.drinking_alcohol) {
      setDrinkAlcohol(localProfile?.drinking_alcohol);
    } else if (userProfile?.drinking_alcohol) {
      setDrinkAlcohol(userProfile?.drinking_alcohol);
    }
    if (localProfile?.smoke_weed) {
      setSmokeWeed(localProfile?.smoke_weed);
    } else if (userProfile?.smoke_weed) {
      setSmokeWeed(userProfile?.smoke_weed);
    }
    if (localProfile?.drug_habits) {
      setUseDrugs(localProfile?.drug_habits);
    } else if (userProfile?.drug_habits) {
      setUseDrugs(userProfile?.drug_habits);
    } 
  }, [localProfile, userProfile]);

  const renderCard = (title, value, setValue) => (
    <View style={styles.card}>
      {/* <Text style={styles.question}>{title}</Text> */}
      <AppText type={FIFTEEN} weight={Poppins_MEDIUM}>
              {title}
            </AppText>
      {options.map((opt, idx) => (
        <TouchableOpacity
          key={idx}
          style={styles.optionRow}
          onPress={() => setValue(opt)}
        >
          {/* <Text style={styles.optionText}>{opt}</Text> */}
          <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
          {opt}
            </AppText>
          <View
            style={[
              styles.radioOuter,
              // value === opt && styles.radioOuterSelected,
            ]}
          >
            {value === opt && <View style={styles.radioInner} />}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );


  const handleSubmit = () => {
    if (isFrom === "editProfile") {
      const lifeStyle = {
        ...localProfile,
        smoke_habits: smokeTobacco,
        drinking_alcohol: drinkAlcohol,
        smoke_weed: smokeWeed,
        drug_habits: useDrugs
      };
      dispatch(setLocalProfile(lifeStyle));
      dispatch(createProfile({ smoke_habits: smokeTobacco,drinking_alcohol: drinkAlcohol,smoke_weed: smokeWeed,drug_habits: useDrugs}, 'editProfile'));
    } else {
          const lifeStyle = {
      ...localProfile,
      smoke_habits: smokeTobacco,
      drinking_alcohol: drinkAlcohol,
      smoke_weed: smokeWeed,
      drug_habits: useDrugs
    };
    dispatch(setLocalProfile(lifeStyle));
      NavigationService.navigate(RELATIONSHIP_TYPE_INFO_SCREEN);
    }
  };


  return (
    <AppSafeAreaView style={styles.container}>
      <KeyBoardAware contentContainerStyle={{justifyContent: "space-between"}}>
        <View style={{marginTop: 30}}>
        {isFrom !== "editProfile" && (
        <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <ProgressBar currentStep={18} totalSteps={19} isSkip={false} />
            
              <AppText
                style={{ color: "#666666" }}
                onPress={() => NavigationService.navigate(RELATIONSHIP_TYPE_INFO_SCREEN)}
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
              marginBottom: 20
            }}
          >
            <AppText
              type={TWENTY_FIVE}
              color={BLACKOPACITY}
              weight={Poppins_REGULAR}
            >
          Lifestyle habits
            </AppText>
        
          </View>

        {renderCard("Do you smoke tobacco?", smokeTobacco, setSmokeTobacco)}
        {renderCard("Do you drink alcohol?", drinkAlcohol, setDrinkAlcohol)}
        {renderCard("Do you smoke weed?", smokeWeed, setSmokeWeed)}
        {renderCard("Do you use drugs?", useDrugs, setUseDrugs)}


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
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20 },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  progressBarBg: {
    flex: 1,
    height: 4,
    backgroundColor: "#E0E0E0",
    borderRadius: 2,
    marginRight: 10,
  },
  progressBarFill: {
    width: "75%", // progress percentage
    height: 4,
    backgroundColor: "#0B5FFF",
    borderRadius: 2,
  },
  skipText: { color: "#666", fontSize: 14 },
  title: { fontSize: 22, fontWeight: "400", marginBottom: 20, color: '#000' },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  question: { fontWeight: "600", fontSize: 14, marginBottom: 10 ,color: '#000'},
  optionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  optionText: { fontSize: 13, color: "#000", fontFamily: Poppins_LIGHT },
  radioOuter: {
    height: 25,
    width: 25,
    borderRadius: 12,
    // borderWidth: 2,
    backgroundColor: "#F1F1F1",
    // borderColor: '#FFC107', // Yellow
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: { borderColor: "#0B5FFF" },
  radioInner: {
    height: 14,
    width: 14,
    borderRadius: 8,
    backgroundColor: '#471749',
  },
  footerText: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    marginVertical: 20,
  },
  navRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  navBtn: {
    backgroundColor: "#fff",
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  navBtnText: { fontSize: 18, fontWeight: "bold", color: "#333" },
});
