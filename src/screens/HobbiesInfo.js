import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import FastImage from "react-native-fast-image";
import {
  backIcons,
  bookIcon,
  cameraIcon,
  gameIcon,
  musicIcon,
} from "../helper/images";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";
import { PRONOUNS_INFO_SCREEN } from "../navigation/routes";
import AppSafeAreaView from "../common/AppSafeAreaView";
import KeyBoardAware from "../common/KeyBoardAware";
import ProgressBar from "../common/ProgressBar";
import { useDispatch, useSelector } from "react-redux";
import AppText, { BLACKOPACITY, Poppins_LIGHT, Poppins_REGULAR, SEMI_BOLD, THIRTEEN, TWENTY_FIVE, WHITE } from "../common/AppText";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";

export default function HobbiesInfo({ route }) {
  const { isFrom = "" } = route?.params || {};
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);

  const allInterests = [
    { id: 1, name: "Music", icon: musicIcon },
    { id: 2, name: "Games", icon: gameIcon },
    { id: 3, name: "Books", icon: bookIcon },
    { id: 4, name: "Photography", icon: cameraIcon },
    { id: 5, name: "Travel", icon: cameraIcon },
    { id: 6, name: "Binge Watchers", icon: musicIcon },
    { id: 7, name: "Thrill Seeker", icon: gameIcon },
    { id: 8, name: "Coffee Date", icon: bookIcon },
    // { id: 9, name: "Photography", icon: cameraIcon },
    // { id: 10, name: "Music", icon: musicIcon },
    // { id: 11, name: "Games", icon: gameIcon },
  ];

  const [selected, setSelected] = useState([]);

  // Prefill
  useEffect(() => {
    if (Array.isArray(localProfile?.hobbies)) {
      setSelected(localProfile.hobbies);
    } else if (Array.isArray(userProfile?.hobbies)) {
      setSelected(userProfile.hobbies);
    }
  }, [localProfile]);

  const toggleSelect = (name) => {
    setSelected((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  const handleSubmit = () => {
    if (isFrom === "editProfile") {
      dispatch(
        setLocalProfile({
          ...localProfile,
          hobbies: selected,
        })
      );
      dispatch(createProfile({ hobbies: selected }, "editProfile"));
    } else {
      dispatch(
        setLocalProfile({
          ...localProfile,
          hobbies: selected,
        })
      );
      NavigationService.navigate(PRONOUNS_INFO_SCREEN);
    }
  };

  return (
    <AppSafeAreaView style={styles.container}>
      <KeyBoardAware
        contentContainerStyle={{ justifyContent: "space-between" }}
      >
        <View style={{ marginTop: 30 }}>
        {isFrom !== "editProfile" && (
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <ProgressBar currentStep={10} totalSteps={19} isSkip={false}/>
           
              <AppText
                style={{ color: "#666666" }}
                onPress={() => NavigationService.navigate(PRONOUNS_INFO_SCREEN)}
              >
                Skip
              </AppText>
           
          </View>
           )}
          <View style={{ width: "100%", marginTop: 30, justifyContent: "space-between", gap: 8 }}>
          <AppText type={TWENTY_FIVE} color={BLACKOPACITY} weight={Poppins_REGULAR}>
          Select Interests/Hobbies
          </AppText>
          <AppText type={THIRTEEN} color={BLACKOPACITY} weight={Poppins_REGULAR}>
          Add hobbies to match with similar people.
          </AppText>
          </View>

          <View style={styles.chipContainer}>
            {allInterests.map((item) => {
              const isSelected = selected.includes(item.name);
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.chip, isSelected && styles.chipSelected]}
                  onPress={() => toggleSelect(item.name)}
                >
                  <FastImage
                    source={item.icon}
                    resizeMode="contain"
                    style={{ width: 20, height: 20, marginRight: 6 }}
                    tintColor={isSelected ? "#fff" : "#000"}
                  />
                  <Text
                    style={[
                      styles.chipText,
                      isSelected && styles.chipTextSelected,
                    ]}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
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
    height: 4,
    backgroundColor: "#0B5FFF",
    borderRadius: 2,
  },
  skipText: { color: "#666", fontSize: 14 },
  title: { fontSize: 22, fontWeight: "400", marginBottom: 6, color: "#000" },
  subtitle: { fontSize: 14, color: "#777", marginBottom: 20, color: "#000" },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 20,
    marginBottom: 15
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 10,
  },
  chipSelected: {
    backgroundColor: "#471749",
  },
  chipText: {
    fontSize: 14,
    color: "#000",
  },
  chipTextSelected: {
    color: "#fff",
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
