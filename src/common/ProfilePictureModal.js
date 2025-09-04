import React, { useState } from "react";
import {
  Modal,
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Text,
} from "react-native";

const ProfilePictureModal = ({ visible, onClose, imageUrl }) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalBackground}>
        <View style={styles.modalContent}>
          <Image
            source={{ uri: imageUrl }}
            style={styles.profileImage}
            resizeMode="contain"
          />
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};


export default ProfilePictureModal;

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f5f5f5",
    },
    thumbnail: {
      width: 100,
      height: 100,
      borderRadius: 50,
    },
    modalBackground: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.9)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalContent: {
      width: "100%",
      height: "100%",
      justifyContent: "center",
      alignItems: "center",
    },
    profileImage: {
      width: "100%",
      height: "80%",
    },
    closeButton: {
      position: "absolute",
      top: 50,
      right: 30,
    //   backgroundColor: "rgba(0,0,0,0.6)",
    //   borderRadius: 30,
      padding: 12,
    },
    closeText: {
      fontSize: 20,
      color: "#fff",
    },
  });