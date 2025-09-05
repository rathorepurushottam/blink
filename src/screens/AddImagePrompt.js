import React, { useState } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  Dimensions,
  Alert,
} from "react-native";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";

import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText, {
  BLACKOPACITY,
  FORTEEN,
  Poppins_LIGHT,
  Poppins_REGULAR,
  THIRTEEN,
  TWENTY_FIVE,
} from "../common/AppText";
import FastImage from "react-native-fast-image";
import { backIcons, cameraIcon } from "../helper/images";
import KeyBoardAware from "../common/KeyBoardAware";
import ProgressBar from "../common/ProgressBar";
import { toastAlert } from "../helper/utility";
import { useDispatch } from "react-redux";
import { uploadProfileImages } from "../actions/profieActions";
import { SpinnerSecond } from "../common/SnipperSecond";
import { colors } from "../theme/color";

const { width } = Dimensions.get("window");

export default function AddImagePrompt({ navigation }) {
  const dispatch = useDispatch();
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [imageUri, setImageUri] = useState(null);
  const [location, setLocation] = useState("");
  const [caption, setCaption] = useState("");
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const prompts = [
    "The way to win me over is...",
    "My simple pleasures...",
    "My most irrational fear is...",
  ];

  const handleSelectImage = () => {
    Alert.alert("Upload Photo", "Choose an option", [
      { text: "Camera", onPress: () => openCamera() },
      { text: "Gallery", onPress: () => openGallery() },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const openCamera = () => {
    launchCamera({ mediaType: "photo", quality: 0.8 }, (res) => {
      if (!res.didCancel && res.assets && res.assets.length > 0) {
        setImageUri(res.assets[0].uri);
      }
    });
  };

  const openGallery = () => {
    launchImageLibrary({ mediaType: "photo", quality: 0.8 }, (res) => {
      if (!res.didCancel && res.assets && res.assets.length > 0) {
        setImageUri(res.assets[0].uri);
      }
    });
  };

  /** 📤 Upload Action */
  const handleUpload = () => {
    if (!imageUri) {
      toastAlert.showToastError("Please Upload Image");
      return;
    }
    if (!selectedPrompt) {
      toastAlert.showToastError("Please Select Prompt");
      return;
    }
    if (!location) {
      toastAlert.showToastError("Please Enter Location");
      return;
    }
    if (!caption) {
      toastAlert.showToastError("Please Enter Caption");
      return;
    }
    // console.log({
    //   prompt: selectedPrompt,
    //   image: imageUri,
    //   location,
    //   caption,
    // });
    var formData = new FormData();
    formData.append("image", {
      uri: imageUri,
      type: "image/jpeg",
      name: "profile.jpeg",
    });
    formData.append("caption", caption);
    formData.append("location", location);
    formData.append("prompt", selectedPrompt);
    dispatch(uploadProfileImages(formData));
  };

  return (
    <AppSafeAreaView style={styles.container}>
      <KeyBoardAware>
        {/* Progress Bar */}
        {/* <View style={styles.progressWrapper}>
        <View style={styles.progressBar} />
      </View> */}
        <View style={{ marginTop: 30, paddingBottom: 10 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <ProgressBar currentStep={1} totalSteps={19} isSkip={true}/>
            
          </View>

          {/* Title */}
          {/* <AppText
            type={TWENTY_FIVE} color={BLACKOPACITY} weight={Poppins_REGULAR}
            style={{marginTop: 30}}
          >
            Add prompt
          </AppText>
          <AppText style={{marginVertical: 20}} type={THIRTEEN} color={BLACKOPACITY} weight={Poppins_REGULAR}>
            Photos with prompt get more likes and spark more conversations.
          </AppText> */}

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
              Add prompt*
            </AppText>
            <AppText
              type={THIRTEEN}
              color={BLACKOPACITY}
              weight={Poppins_REGULAR}
            >
              Photos with prompt get more likes and spark more conversations.
            </AppText>
          </View>

          {/* Prompt Dropdown */}
          <View style={styles.dropdownWrapper}>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setDropdownVisible(!dropdownVisible)}
            >
              <AppText style={styles.dropdownText}>
                {selectedPrompt || "Select a Prompt"}
              </AppText>

              <FastImage
                source={backIcons}
                resizeMode="contain"
                style={{ width: 15, height: 15, transform: dropdownVisible ? 'rotateX(180deg) rotateZ(1.6rad)' : 'rotateX(360deg) rotateZ(1.6rad)' }}
              />
            </TouchableOpacity>
            {dropdownVisible && (
              <View style={styles.dropdownMenu}>
                {prompts.map((p, i) => (
                  <TouchableOpacity
                    key={i}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedPrompt(p);
                      setDropdownVisible(false);
                    }}
                  >
                    <AppText>{p}</AppText>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Image Picker */}
          <TouchableOpacity
            style={styles.imageWrapper}
            onPress={handleSelectImage}
          >
            {imageUri ? (
              <>
                <Image source={{ uri: imageUri }} style={styles.image} />
                <TouchableOpacity
                  style={styles.replaceBtn}
                  onPress={handleSelectImage}
                >
                  {/* <Ionicons name="camera-outline" size={16} color="#fff" /> */}
                  <FastImage
                    source={cameraIcon}
                    resizeMode="contain"
                    style={{ width: 15, height: 15 }}
                    tintColor={colors.white}
                  />
                  <AppText style={styles.replaceText}>Replace</AppText>
                </TouchableOpacity>
              </>
            ) : (
              <FastImage
                source={cameraIcon}
                resizeMode="center"
                style={{ width: 55, height: 55 }}
                tintColor={'#471749'}
              />
            )}
          </TouchableOpacity>

          {/* Location Input */}
          <TextInput
            style={[styles.input, { height: 55 }]}
            placeholder="Add a Location"
            placeholderTextColor="#999"
            value={location}
            onChangeText={(text) => {
              const filtered = text.replace(/[^a-zA-Z\s,]/g, "");
              setLocation(filtered);
            }}
          />

          {/* Caption Input */}
          <TextInput
            style={[styles.input, styles.captionInput]}
            placeholder="Add a caption"
            placeholderTextColor="#999"
            multiline
            value={caption}
            onChangeText={setCaption}
          />

          {/* Buttons */}
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.uploadBtn} onPress={handleUpload}>
              <AppText style={styles.uploadText} type={FORTEEN}>
                Upload
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => navigation.goBack()}
            >
              <AppText style={styles.cancelText} type={FORTEEN}>
                Cancel
              </AppText>
            </TouchableOpacity>
          </View>
        </View>
      </KeyBoardAware>
      <SpinnerSecond />
    </AppSafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20 },
  progressWrapper: {
    height: 4,
    backgroundColor: "#eee",
    borderRadius: 2,
    marginVertical: 10,
  },
  progressBar: {
    height: 4,
    width: "20%",
    backgroundColor: "#0B5FFF",
    borderRadius: 2,
  },
  title: { marginTop: 30 },
  subtitle: { fontSize: 13, color: "#555", marginBottom: 20 },
  dropdown: {
    // borderWidth: 1,
    // borderColor: "#F1F1F1",
    marginTop: 25,
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  dropdownText: { fontSize: 14, color: "#333" },
  dropdownWrapper: {
    position: "relative",
    zIndex: 10,
  },
  dropdownMenu: {
    // borderWidth: 1,
    // borderColor: "#ddd",
    // position: "absolute",
    // left: 0,
    // right: 0,
    // bottom: "100%",
    marginBottom: 6,
    borderRadius: 8,
    backgroundColor: "#fff",
    overflow: "hidden",
    zIndex: 999,
    elevation: 3,
  },
  dropdownItem: {
    padding: 14,
    // borderBottomWidth: 1,
    // borderColor: "#eee",
  },
  imageWrapper: {
    marginTop: 20,
    height: width * 0.6,
    backgroundColor: "#fff",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%" },
  replaceBtn: {
    position: "absolute",
    bottom: 10,
    left: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  replaceText: { color: "#fff", fontSize: 12, marginLeft: 5 },
  input: {
    marginTop: 15,
    // borderWidth: 1,
    // borderColor: "#ddd",
    borderRadius: 15,
    padding: 12,
    fontSize: 14,
    color: "#000",
    backgroundColor: "#fff",
  },
  captionInput: { height: 120, textAlignVertical: "top" },
  btnRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
  },
  uploadBtn: {
    backgroundColor: "#471749",
    paddingVertical: 14,
    borderRadius: 15,
    flex: 0.48,
    alignItems: "center",
  },
  uploadText: { color: "#fff", fontWeight: "600" },
  cancelBtn: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    borderRadius: 15,
    flex: 0.48,
    alignItems: "center",
  },
  cancelText: { color: "#333", fontWeight: "500" },
});
