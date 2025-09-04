import { StyleSheet, TouchableOpacity, View, Alert } from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText, {
  BLACKOPACITY,
  Poppins_REGULAR,
  THIRTEEN,
  TWELVE,
  TWENTY_FIVE,
} from "../common/AppText";
import FastImage from "react-native-fast-image";
import { addIcon, backIcons, cameraIcon } from "../helper/images";
import { colors } from "../theme/color";
import ProgressBar from "../common/ProgressBar";
import NavigationService from "../navigation/NavigationService";
import { ADD_IMAGE_PROMPT_SCREEN, BASIC_INFO_SCREEN } from "../navigation/routes";
import { useEffect, useState, useCallback, useRef } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import KeyBoardAware from "../common/KeyBoardAware";
import { SpinnerSecond } from "../common/SnipperSecond";
import { setLocalProfile, setLoading } from "../slices/authSlice";
import { useFocusEffect } from '@react-navigation/native';

const MAX_SLOTS = 6;

function normalizeImages(raw) {
  if (!Array.isArray(raw)) return Array(MAX_SLOTS).fill(null);
  const unique = [];
  const seen = new Set();
  for (const item of raw) {
    const path = item?.path || item?.image || item?.url || item?.uri || null;
    if (!path) continue;
    if (seen.has(path)) continue;
    seen.add(path);
    // normalize shape
    unique.push({ path });
    if (unique.length >= MAX_SLOTS) break;
  }
  while (unique.length < MAX_SLOTS) unique.push(null);
  return unique;
}

const getUri = (slot) => slot?.path || slot?.image || slot?.url || slot?.uri || null;

const UploadPhoto = () => {
  const dispatch = useDispatch();
  const userImages = useSelector((state) => state.profile.userProfile?.user_images, shallowEqual);
  const localImages = useSelector((state) => state.auth.localProfile?.user_images, shallowEqual);
  const localProfile = useSelector((state) => state.auth.localProfile);
  const isLoading = useSelector((state) => state.auth.isLoading);

  useFocusEffect(
    useCallback(() => {
      if (isLoading) {
        dispatch(setLoading(false));
      }
    }, [dispatch, isLoading])
  );

  const [photos, setPhotos] = useState(Array(MAX_SLOTS).fill(null));
  const photosJsonRef = useRef(JSON.stringify(Array(MAX_SLOTS).fill(null)));

  useEffect(() => {
    photosJsonRef.current = JSON.stringify(photos);
  }, [photos]);

  // Prefer server images when available
  useEffect(() => {
    if (Array.isArray(userImages) && userImages.length > 0) {
      const next = normalizeImages(userImages);
      const nextJson = JSON.stringify(next);
      if (nextJson !== photosJsonRef.current) {
        setPhotos(next);
      }
    }
  }, [userImages]);

  // Fallback to local when server empty
  useEffect(() => {
    const hasServer = Array.isArray(userImages) && userImages.length > 0;
    if (!hasServer && Array.isArray(localImages)) {
      const next = normalizeImages(localImages);
      const nextJson = JSON.stringify(next);
      if (nextJson !== photosJsonRef.current) {
        setPhotos(next);
      }
    }
  }, [localImages, userImages]);

  // Persist local photos when changed (strictly guarded)
  const savedImagesJsonRef = useRef(photosJsonRef.current);
  useEffect(() => {
    const current = normalizeImages(localProfile?.user_images);
    const currentJson = JSON.stringify(current);
    const photosJson = photosJsonRef.current;

    // Only persist when Redux doesn't already have these exact images
    if (currentJson !== photosJson) {
      // Avoid double-dispatching the same payload
      if (savedImagesJsonRef.current !== photosJson) {
        savedImagesJsonRef.current = photosJson;
        dispatch(
          setLocalProfile({
            ...localProfile,
            user_images: photos,
          })
        );
      }
    }
  }, [photos, localProfile]);

  console.log(userImages, "userImages");
  console.log(localImages, "localImages");
  console.log(localProfile, "localProfile");

  return (
    <AppSafeAreaView style={{ paddingHorizontal: 20 }}>
      <KeyBoardAware contentContainerStyle={{justifyContent: "space-between"}}>
      <View style={{ marginTop: 30 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <ProgressBar currentStep={1} totalSteps={19} isSkip={true}/>
            
          </View>

        {/* Title */}
        <View style={{ width: "100%", marginTop: 30, justifyContent: "space-between", gap: 8 }}>
          <AppText type={TWENTY_FIVE} color={BLACKOPACITY} weight={Poppins_REGULAR}>
            Upload Your Best Look*
          </AppText>
          <AppText type={THIRTEEN} color={BLACKOPACITY} weight={Poppins_REGULAR}>
            Pick a clear photo. First impressions matter!
          </AppText>
        </View>

        {/* Photo Section */}
        <View style={{ width: "100%", marginTop: 40 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
            {/* Main Photo */}
            <TouchableOpacity style={styles.mainPic} onPress={() => NavigationService.navigate(ADD_IMAGE_PROMPT_SCREEN)}>
              {getUri(photos[0]) ? (
                <FastImage source={{ uri: getUri(photos[0]) }} style={styles.image} />
              ) : (
                <FastImage source={cameraIcon} resizeMode="contain" style={{ width: 80, height: 80 }} tintColor={'#471749'}/>
              )}
            </TouchableOpacity>

            {/* Right Side Photos */}
            <View style={{ width: "100%", gap: 10 }}>
              {[1, 2].map((i) => (
                <TouchableOpacity key={i} style={styles.sidePic} onPress={() => NavigationService.navigate(ADD_IMAGE_PROMPT_SCREEN)}>
                  {getUri(photos[i]) ? (
                    <FastImage source={{ uri: getUri(photos[i]) }} style={styles.image} />
                  ) : (
                    <FastImage source={addIcon} resizeMode="contain" style={{ width: 25, height: 25 }} tintColor={'#471749'}/>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Bottom Photos */}
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginTop: 15 }}>
            {[3, 4, 5].map((i) => (
              <TouchableOpacity key={i} style={styles.sidePic} onPress={() => NavigationService.navigate(ADD_IMAGE_PROMPT_SCREEN)}>
                {getUri(photos[i]) ? (
                  <FastImage source={{ uri: getUri(photos[i]) }} style={styles.image} />
                ) : (
                  <FastImage source={addIcon} resizeMode="contain" style={{ width: 25, height: 25 }} tintColor={'#471749'}/>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Tips Section */}
        <View style={{ width: "100%", marginTop: 30 }}>
          {[
            "Use a clear photo of your face",
            "Smile or look natural — no sunglasses or heavy filters",
            "Make sure you’re the only one in the picture",
            "Good lighting = great first impression",
            "Avoid blurry, dark, or group photos",
          ].map((tip, idx) => (
            <View key={idx} style={{ flexDirection: "row", alignItems: "center", gap: 15, marginTop: 10 }}>
              <View style={{ width: 8, height: 8, borderRadius: 50, backgroundColor: colors.black }} />
              <AppText type={TWELVE} color={BLACKOPACITY} weight={Poppins_REGULAR}>{tip}</AppText>
            </View>
          ))}
        </View>

        {/* Next Button */}
       
      </View>
      <TouchableOpacity
          style={{
            width: 50,
            height: 50,
            backgroundColor: colors.white,
            borderRadius: 50,
            alignItems: "center",
            justifyContent: "center",
            alignSelf: "flex-end",
            // margin: 20,
            marginTop: 20,
            marginBottom: "5%"
          }}
          disabled={photos[0] === null}
          onPress={() => NavigationService.navigate(BASIC_INFO_SCREEN)}
        >
          <FastImage source={backIcons} resizeMode="contain" style={{ width: 20, height: 20 }} />
        </TouchableOpacity>
      </KeyBoardAware>
      {isLoading && <SpinnerSecond />}
    </AppSafeAreaView>
  );
};

export default UploadPhoto;

const styles = StyleSheet.create({
  mainPic: {
    backgroundColor: colors.white,
    width: "61%",
    height: 250,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
  },
  sidePic: {
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    width: "30%",
    height: 120,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },
});
