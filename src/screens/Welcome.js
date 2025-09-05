import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { logo, splash } from "../helper/images";
import FastImage from "react-native-fast-image";
import NavigationService from "../navigation/NavigationService";
import {
  AUTHSTACK,
  BOTTOM_NAVIGATION_STACK,
  UPLOAD_PHOTO_SCREEN,
} from "../navigation/routes";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { USER_TOKEN_KEY } from "../helper/Constants";
import { useDispatch } from "react-redux";
import { getUserProfile } from "../actions/profieActions";

const Welcome = () => {
  const dispatch = useDispatch();
  const [token, setToken] = useState(null);
  useEffect(() => {
    bootStrap();
  }, []);

  const bootStrap = async () => {
    try {
      const token = await AsyncStorage.getItem(USER_TOKEN_KEY);
      setToken(token);
      if (token) {
        let isNavigate = true;
        dispatch(getUserProfile(isNavigate));
        // NavigationService.reset(BOTTOM_NAVIGATION_STACK);
      } else {
        setTimeout(() => {
          NavigationService.reset(AUTHSTACK);
        }, 2000);
      }
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <ImageBackground source={splash} resizeMode="cover" style={styles.imageBg}>
      <View style={{ marginBottom: 60 }}>
        {!token && (
          <>
            <TouchableOpacity
              style={{
                backgroundColor: "#FFFFFF",
                justifyContent: "center",
                alignItems: "center",
                paddingVertical: 15,
                width: "30%",
                borderRadius: 15,
                alignSelf: "center",
              }}
            >
              <Text style={{ color: "#151515", fontWeight: "500" }}>
                Get Started
              </Text>
            </TouchableOpacity>
            <Text
              style={{
                paddingHorizontal: 30,
                color: "#FFFFFF",
                marginTop: 10,
                textAlign: "center",
                fontWeight: "500",
                fontSize: 10
              }}
            >
              By tapping “Get Started”, you are agree our Terms. Learn how we
              process your data in our privacy policy and cookies policy.
            </Text>
          </>
        )}
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  imageBg: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "flex-end",
  },
  logo: { width: 190, height: 160, alignSelf: "center", marginTop: 50 },
});

export default Welcome;
