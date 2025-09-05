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
import { PETS_INFO_SCREEN, STUDY_INFO_SCREEN } from "../navigation/routes";
import KeyBoardAware from "../common/KeyBoardAware";
import { useDispatch, useSelector } from "react-redux";
import { setLocalProfile } from "../slices/authSlice";

const EthincityInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const dispatch = useDispatch();
  const localProfile = useSelector((state) => state.auth.localProfile);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    if (localProfile?.user_ethnicity) {
      setSelected(localProfile.user_ethnicity);
    }
  }, [localProfile]);

  const handleSubmit = (item) => {
    // setSelected(next);
    dispatch(
      setLocalProfile({
        ...localProfile,
        user_ethnicity: selected,
      })
    );
    NavigationService.navigate(PETS_INFO_SCREEN);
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
            <ProgressBar currentStep={8} totalSteps={19} isSkip={false} />
            {isFrom !== "editProfile" && (
              <AppText
                style={{ color: "#666666" }}
                onPress={() => NavigationService.navigate(PETS_INFO_SCREEN)}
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
              What is your Ethincity?
            </AppText>
          </View>

          <View style={styles.card}>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => setSelected("Asian")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Asian
              </AppText>
              <RadioButton label="Asian" value="Asian" selected={selected} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 10,
              }}
              onPress={() => setSelected("Black / African Descent")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Black / African Descent
              </AppText>
              <RadioButton
                label="Black / African Descent"
                value="Black / African Descent"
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
              onPress={() => setSelected("Hispanic / Latino")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Hispanic / Latino
              </AppText>
              <RadioButton
                label="Hispanic / Latino"
                value="Hispanic / Latino"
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
              onPress={() => setSelected("White / Caucasian")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                White / Caucasian
              </AppText>
              <RadioButton
                label="White / Caucasian"
                value="White / Caucasian"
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
              onPress={() => setSelected("Middle Eastern")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Middle Eastern
              </AppText>
              <RadioButton
                label="Middle Eastern"
                value="Middle Eastern"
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
              onPress={() => setSelected("Native American / Indigenous")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Native American / Indigenous
              </AppText>
              <RadioButton
                label="Native American / Indigenous"
                value="Native American / Indigenous"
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
              onPress={() => setSelected("South Asian")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                South Asian
              </AppText>
              <RadioButton
                label="South Asian"
                value="South Asian"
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
              onPress={() => setSelected("East Asian")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                East Asian
              </AppText>
              <RadioButton
                label="East Asian"
                value="East Asian"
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
              onPress={() => setSelected("Pacific Islander")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Pacific Islander
              </AppText>
              <RadioButton
                label="Pacific Islander"
                value="Pacific Islander"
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
              onPress={() => setSelected("Mixed / Multiracial")}
            >
              <AppText type={THIRTEEN} weight={Poppins_LIGHT}>
                Mixed / Multiracial
              </AppText>
              <RadioButton
                label="Mixed / Multiracial"
                value="Mixed / Multiracial"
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
        </View>
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default EthincityInfo;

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
