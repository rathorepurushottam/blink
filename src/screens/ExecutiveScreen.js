import FastImage from "react-native-fast-image";
import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText, {
  FORTEEN,
  Poppins_LIGHT,
  Poppins_REGULAR,
  Poppins_SEMI_BOLD,
  SIXTEEN,
  TWELVE,
  TWENTY_FIVE,
  WHITE,
} from "../common/AppText";
import KeyBoardAware from "../common/KeyBoardAware";
import {
  articleIcon,
  instagramIcon,
  vipBadgeIcon,
  youtubeIcon,
} from "../helper/images";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CheckBox from "../common/CheckBox";
import { useState } from "react";
import Dropdown from "../common/Dropdown";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";

const ExecutiveScreen = () => {
  const [notability, setNotability] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");

  return (
    <AppSafeAreaView
      style={{ backgroundColor: "#FDCB50" }}
      statusColor={"#FDCB50"}
    >
      <KeyBoardAware style={{ paddingHorizontal: 20 }}>
        <View
          style={{
            marginTop: 30,
            flexDirection: "row",
            alignItems: "center",
            gap: 20,
          }}
        >
          <View
            style={{
              backgroundColor: "#FFFFFF30",
              borderWidth: 1,
              borderColor: "#FDCB50",
              borderRadius: 50,
              padding: 10,
            }}
          >
            <FastImage
              source={vipBadgeIcon}
              style={{ width: 40, height: 40 }}
              resizeMode="contain"
            />
          </View>
          <AppText type={TWENTY_FIVE} weight={Poppins_REGULAR}>
            Executive
          </AppText>
        </View>
        <AppText
          type={FORTEEN}
          style={{ color: "#151515CC", marginVertical: 20 }}
          weight={Poppins_REGULAR}
        >
          Earn Your VIP Badge — Verified via Instagram.
        </AppText>
        <View style={{ marginTop: 10 }}>
          <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD}>
            Confirm Authenticity
          </AppText>
          <TextInput
            placeholder="Full Name"
            placeholderTextColor={"#FFFFFF"}
            style={{
              height: 51,
              backgroundColor: "#0000004D",
              borderRadius: 15,
              paddingHorizontal: 20,
              marginVertical: 10,
              color: colors.white,
              fontSize: 16,
            }}
          />
        </View>
        <View style={{ marginTop: 15 }}>
          <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD}>
            Confirm Notability
          </AppText>
          <View
            style={{
              marginTop: 10,
              flexDirection: "row",
              justifyContent: "space-between",
              width: "80%",
            }}
          >
            <CheckBox
              label="Influencer"
              selected={notability === "Influencer"}
              onPress={() => setNotability("Influencer")}
            />
            <CheckBox
              label="Entrepreneur"
              selected={notability === "Entrepreneur"}
              onPress={() => setNotability("Entrepreneur")}
            />
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: "80%",
            }}
          >
            <CheckBox
              label="Artist"
              selected={notability === "Artist"}
              onPress={() => setNotability("Artist")}
            />
            <CheckBox
              label="Public Figure"
              selected={notability === "Public Figure"}
              onPress={() => setNotability("Public Figure")}
            />
          </View>
        </View>
        <View style={{ marginTop: 15 }}>
          <Dropdown
            data={["Option 1", "Option 2", "Option 3", "Option 4"]}
            placeholder={"Country"}
            selected={country}
            onSelect={setCountry}
            //  style={{width: "90%"}}
          />
          <View
            style={{
              marginTop: 15,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Dropdown
              data={["Option 1", "Option 2", "Option 3", "Option 4"]}
              placeholder={"State"}
              selected={state}
              onSelect={setState}
              style={{ width: "48%" }}
            />
            <Dropdown
              data={["Option 1", "Option 2", "Option 3", "Option 4"]}
              placeholder={"City"}
              selected={city}
              onSelect={setCity}
              style={{ width: "48%" }}
            />
          </View>
        </View>
        <View style={{ marginTop: 25 }}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD}>
              Add Supporting Links
            </AppText>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 5,
                backgroundColor: colors.white,
                height: 36,
                width: 84,
                borderRadius: 20,
                justifyContent: "center",
              }}
            >
              <AppText type={SIXTEEN}>+</AppText>
              <AppText type={FORTEEN}>Add</AppText>
            </View>
          </View>
          <View
            style={{
              backgroundColor: "#0000004D",
              height: 51,
              borderRadius: 15,
              marginVertical: 10,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <TextInput
              placeholder="https://www.instagram.com/username/"
              placeholderTextColor={"#FFFFFF"}
              style={{
                height: 51,
                paddingHorizontal: 20,
                color: colors.white,
                fontSize: 16,
                width: "90%",
              }}
            />
            <FastImage
              source={instagramIcon}
              style={{ width: 20, height: 20, marginRight: 10 }}
              resizeMode="contain"
            />
          </View>
          <View
            style={{
              backgroundColor: "#0000004D",
              height: 51,
              borderRadius: 15,
              marginVertical: 10,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <TextInput
              placeholder="https://www.youtube.com/channel/channelid"
              placeholderTextColor={"#FFFFFF"}
              style={{
                height: 51,
                paddingHorizontal: 20,
                color: colors.white,
                fontSize: 16,
                width: "90%",
              }}
            />
            <FastImage
              source={youtubeIcon}
              style={{ width: 20, height: 20, marginRight: 10 }}
              resizeMode="contain"
            />
          </View>
          <View
            style={{
              backgroundColor: "#0000004D",
              height: 51,
              borderRadius: 15,
              marginVertical: 10,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <TextInput
              placeholder="https://www.example.com/articles"
              placeholderTextColor={"#FFFFFF"}
              style={{
                height: 51,
                paddingHorizontal: 20,
                color: colors.white,
                fontSize: 16,
                width: "90%",
              }}
            />
            <FastImage
              source={articleIcon}
              style={{ width: 20, height: 20, marginRight: 10 }}
              resizeMode="contain"
            />
          </View>
        </View>
        <View style={{ marginVertical: 20 }}>
          {/* Boost Button */}
          <TouchableOpacity style={styles.boostBtn}>
            <Text style={styles.boostBtnText}>Submit & Verify</Text>
          </TouchableOpacity>

          {/* Not Now */}
          <TouchableOpacity style={styles.notNowBtn} onPress={() => NavigationService.goBack()}>
            <Text style={styles.notNowText}>Not Now</Text>
          </TouchableOpacity>
        </View>
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default ExecutiveScreen;

const styles = StyleSheet.create({
  boostBtn: {
    backgroundColor: colors.white,
    paddingVertical: 16,
    borderRadius: 12,
    // marginTop: 25,
    alignItems: "center",
  },
  boostBtnText: {
    color: "#000",
    // fontWeight: "700",
    fontSize: 16,
  },
  notNowBtn: {
    marginTop: 15,
    backgroundColor: "#0000004D",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  notNowText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
  },
});
