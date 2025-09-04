import React from "react";
import {
  Modal,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
} from "react-native";
import AppText, {
  EIGHTEEN,
  FORTEEN,
  Poppins_LIGHT,
  Poppins_REGULAR,
  SIXTEEN,
} from "./AppText";
import { defaultUserPic, sendIcon, twoHeartsIcon } from "../helper/images";
import { useSelector } from "react-redux";
import FastImage from "react-native-fast-image";
import NavigationService from "../navigation/NavigationService";

const MatchModal = ({ visible, onClose, matchedUser }) => {
  const onSendMessage = () => {
    NavigationService.navigate("MESSAGE_SCREEN");
  }
  const userProfile = useSelector((state) => state.profile.userProfile);
  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <View style={styles.container}>
            {/* Top Text */}
            <AppText
              style={styles.matchText}
              type={EIGHTEEN}
              weight={Poppins_LIGHT}
            >
              You and {matchedUser?.matchWith?.first_name} liked each other!
            </AppText>

            {/* Profile Images with heart in middle */}
            <View style={styles.imagesContainer}>
              <Image source={{uri: userProfile?.profile_photo}} style={styles.image1} />
              <View style={styles.iconWrapper}>
                <Image
                  source={twoHeartsIcon}
                  style={styles.icon}
                  resizeMode="contain"
                />
              </View>
              <Image source={{uri: matchedUser?.matchWith?.profile_photo}} style={styles.image} />
            </View>

            {/* Match Title */}
            <View style={{ marginTop: 50, alignItems: "center" }}>
              <Text style={styles.title}>It’s a Match</Text>
              <Text style={styles.subtitle}>
                Start conversation now with each other.
              </Text>
            </View>

            {/* Button */}
            <TouchableOpacity style={styles.button} onPress={onSendMessage}>
              <FastImage
                source={sendIcon}
                style={{ width: 42, height: 42 }}
                resizeMode="contain"
              />
              <AppText
                style={styles.buttonText}
                type={SIXTEEN}
                weight={Poppins_REGULAR}
              >
                Send Message
              </AppText>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    backgroundColor: "#F6DFF3",
    borderRadius: 15,
    padding: 20,
    width: "85%",
    alignItems: "center",
    position: "relative",
    height: "65%",
  },
  matchText: {
    marginVertical: 30,
    textAlign: "center",
  },
  imagesContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 50,
    alignSelf: "center",
  },
  image1: {
    width: 100,
    height: 100,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: "#fff",
    position: "absolute",
    right: 40,
    top: -40,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: "#fff",
    position: "absolute",
    left: 40,
    top: 10,
  },
  iconWrapper: {
    backgroundColor: "#0146AB",
    padding: 12,
    borderRadius: 50,
    zIndex: 1,
    borderWidth: 2,
    borderColor: "#fff",
  },
  icon: {
    height: 25,
    width: 25,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 6,
    color: "#000",
  },
  subtitle: {
    fontSize: 14,
    color: "#666666",
    marginBottom: 30,
    textAlign: "center",
    fontWeight: "500",
  },
  button: {
    backgroundColor: "#471749",
    flexDirection: "row",
    width: "85%",
    height: 60,
    paddingHorizontal: 10,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
    alignItems: "center",
    gap: 30,
    // justifyContent: "center"
  },
  buttonText: {
    color: "#FCFCFC",
  },
  closeBtn: {
    position: "absolute",
    top: 10,
    right: 15,
  },
  closeText: {
    fontSize: 20,
    color: "#333",
  },
});

export default MatchModal;
