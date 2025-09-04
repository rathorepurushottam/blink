import React, { useRef, useState } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  FlatList,
  PanResponder,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import {
  appIcon,
  backIcons,
  birthdayIcon,
  chatIcon,
  defaultUserPic,
  drinkIcon,
  genderIcon,
  heartIcon,
  homeIcon,
  likeIcon,
  magnetIcon,
  medicineIcon,
  moreOptionIcon,
  professionIcon,
  profileExtraPic,
  relationshipIcon,
  religionIcon,
  scaleIcon,
  searchIcon,
  smokeIcon,
  superLikeIcon,
  verifiedIcon,
  weedIcon,
} from "../helper/images";
import FastImage from "react-native-fast-image";
import { colors } from "../theme/color";
import AppText, {
  BLACK,
  BOLD,
  EIGHTEEN,
  FORTEEN,
  Poppins_BOLD,
  Poppins_SEMI_BOLD,
  SEMI_BOLD,
  SIXTEEN,
  THIRTEEN,
  TWELVE,
  TWENTY_FOUR,
  WHITE,
} from "../common/AppText";
import KeyBoardAware from "../common/KeyBoardAware";
import NavigationService from "../navigation/NavigationService";
import { useDispatch } from "react-redux";
import { giveLike, giveSuperLike } from "../actions/profieActions";
import { IMAGE_BASE_URL } from "../helper/utility";

const { width, height } = Dimensions.get("window");
const CARD_WIDTH = width - 20;
const CARD_HEIGHT = height * 0.7;

const ProfileInfo = ({ route }) => {
  
  let userData = route?.params?.data;
  const dispatch = useDispatch();

  const calculateAge = (dob) => {
    // const dob = "1993-09-20T00:00:00.000Z";
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();

    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    return age;
  };

  const beforeDelims = (s) => s?.split(/[\/,;|\(\)\-]+/)[0].trim();

  const handleSwipeRight = (id) => {
    dispatch(giveLike(id));
  };

  const handleGiveSuperLike = (id) => {
    dispatch(giveSuperLike(id));
  };


  // Build images array for slider with safe, absolute URIs
  const isHttpUrl = (s) => typeof s === 'string' && /^https?:\/\//i.test(s.trim());
  const toAbsoluteUri = (s) => {
    if (!s || typeof s !== 'string') return null;
    const trimmed = s.trim();
    if (trimmed.length === 0) return null;
    if (isHttpUrl(trimmed)) return trimmed;
    // fallback to IMAGE_BASE_URL for relative paths
    const base = IMAGE_BASE_URL?.replace(/\/$/, '') || '';
    let path = trimmed.replace(/^\/+/, '');
    // If it's just a filename (no slash), map to public/user-images
    if (!/\//.test(path)) {
      path = `public/user-images/${path}`;
    }
    return base ? `${base}/${path}` : null;
  };
  const extractUri = (item) => {
    if (!item) return null;
    if (typeof item === 'string') return toAbsoluteUri(item) || null;
    if (typeof item === 'object') {
      // try common fields
      return (
        toAbsoluteUri(item.url) ||
        toAbsoluteUri(item.image) ||
        toAbsoluteUri(item.path) ||
        toAbsoluteUri(item.uri) ||
        null
      );
    }
    return null;
  };
  const getValidUri = (uri) => (typeof uri === 'string' && uri.trim().length > 0 ? (isHttpUrl(uri) ? uri : toAbsoluteUri(uri)) : null);
  const rawImages = Array.isArray(userData?.user_images) ? userData.user_images : [];
  const images = rawImages
    .map(extractUri)
    .filter(Boolean);
  if (images.length === 0) {
    const fallback = extractUri(userData?.profile_photo) || getValidUri(userData?.profile_photo);
    if (fallback) images.push(fallback);
  }
  console.log('ProfileInfo images array →', images);

  const [activeIndex, setActiveIndex] = useState(0);
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });
  const onViewRef = useRef(({ viewableItems }) => {
    if (viewableItems && viewableItems.length > 0 && typeof viewableItems[0].index === 'number') {
      setActiveIndex(viewableItems[0].index);
    }
  });

  // Swipe gestures for actions (right = like, up = super like)
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_evt, gesture) => {
        const { dx, dy } = gesture;
        // start responding if movement is noticeable
        return Math.abs(dx) > 12 || Math.abs(dy) > 12;
      },
      onPanResponderRelease: (_evt, gesture) => {
        const { dx, dy } = gesture;
        try {
          // Up swipe → Super Like
          if (dy < -80) {
            handleGiveSuperLike(userData?._id);
            return;
          }
          // Right swipe → Like
          if (dx > 80) {
            handleSwipeRight(userData?._id);
            return;
          }
        } catch (e) {}
      },
    })
  ).current;


  return (
    <AppSafeAreaView>
      <KeyBoardAware style={{ paddingHorizontal: 20 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginVertical: 10,
          }}
        >
          <TouchableOpacity
            style={{
              height: 40,
              width: 40,

              justifyContent: "center",
              borderRadius: 50,
            }}
            onPress={() => NavigationService.goBack()}
          >
            <FastImage
              source={backIcons}
              resizeMode="contain"
              tintColor={colors.black}
              style={{
                width: 20,
                height: 20,
                transform: [{ rotateX: "180deg" }, { rotateY: "3rad" }],
              }}
            />
          </TouchableOpacity>
          <FastImage source={appIcon} style={{ width: 30, height: 30 }} />
        </View>
        <View style={styles.card}>
          {/* Image slider */}
          {images?.length > 0 && (
            <View {...panResponder.panHandlers}>
              <FlatList
                data={images}
                keyExtractor={(uri, idx) => `${uri || 'placeholder'}-${idx}`}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
                removeClippedSubviews={false}
                renderItem={({ item }) => (
                  <View style={[styles.slide, { width: CARD_WIDTH, height: CARD_HEIGHT }] }>
                    {item ? (
                      <Image
                        source={{ uri: item }}
                        style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
                        resizeMode="cover"
                        onError={(e) => console.log('RN Image slider load error:', item, e?.nativeEvent)}
                        onLoad={() => console.log('RN Image slider loaded:', item)}
                      />
                    ) : (
                      <Image
                        source={defaultUserPic}
                        style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
                        resizeMode="cover"
                      />
                    )}
                  </View>
                )}
                onViewableItemsChanged={onViewRef.current}
                viewabilityConfig={viewConfigRef.current}
              />
              {/* Dots indicator */}
              {images.length > 1 && (
                <View style={styles.dotsContainer}>
                  {images.map((_, idx) => (
                    <View
                      key={`dot-${idx}`}
                      style={[
                        styles.dot,
                        { backgroundColor: activeIndex === idx ? "#DB8ACD" : '#00000080' },
                      ]}
                    />
                  ))}
                </View>
              )}
            </View>
          )}

          {/* Name and Age */}
          <View style={styles.bottomInfo}>
            {/* Chat & Favorite */}
            <View style={styles.iconRow}>
            <View style={styles.nameRow}>
            <Text style={styles.name}>
              {userData?.first_name}, {calculateAge(userData?.date_of_birth)}
            </Text>
          </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "flex-end",
                  gap: 20,
                  width: "100%",
                }}
              >
                <TouchableOpacity
                  // style={styles.favoriteIcon}
                  onPress={() => handleGiveSuperLike(userData?._id)}
                >
                  <FastImage
                    source={superLikeIcon}
                    resizeMode="contain"
                    style={{ width: 40, height: 40 }}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleSwipeRight(userData?._id)}
                >
                  <FastImage
                    source={likeIcon}
                    resizeMode="contain"
                    style={{ width: 40, height: 40 }}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
        <View style={{marginVertical: 20}}>
          <AppText color={BLACK} type={SIXTEEN} weight={Poppins_BOLD}>Location</AppText>
          <AppText style={{color: "#000000B2"}} type={TWELVE}>{userData?.location?.city}</AppText>
        </View>
        {userData?.user_bio && (
          <View
            style={{
              marginTop: 20,
              alignItems: "center",
              paddingHorizontal: 50,
            }}
          >
            <AppText>My Greatest Strength</AppText>
            <AppText
              type={EIGHTEEN}
              weight={Poppins_BOLD}
              style={{ textAlign: "center", marginVertical: 10 }}
            >
              {userData?.user_bio}
            </AppText>
          </View>
        )}

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-evenly",
            marginVertical: 15,
          }}
        >
          <View style={styles.detailBox}>
            <FastImage
              source={birthdayIcon}
              resizeMode="contain"
              style={{ width: 20, height: 20 }}
            />
            <AppText style={{ color: "#666666" }}>
              {calculateAge(userData?.date_of_birth)}
            </AppText>
          </View>
          <View style={styles.detailBox}>
            <FastImage
              source={genderIcon}
              resizeMode="contain"
              style={{ width: 20, height: 20 }}
            />
            <AppText style={{ color: "#666666" }}>{userData?.gender}</AppText>
          </View>
          <View style={styles.detailBox}>
            <FastImage
              source={scaleIcon}
              resizeMode="contain"
              style={{ width: 20, height: 20 }}
            />
            <AppText style={{ color: "#666666" }}>
              {userData?.user_height}
            </AppText>
          </View>
          <View style={styles.detailBox}>
            <FastImage
              source={magnetIcon}
              resizeMode="contain"
              style={{ width: 20, height: 20 }}
            />
            <AppText style={{ color: "#666666" }}>
              {beforeDelims(userData?.sexualOrientation)}
            </AppText>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-evenly",
            marginVertical: 10,
          }}
        >
          {userData?.drug_habits && (
            <View style={styles.detailBox}>
              <FastImage
                source={medicineIcon}
                resizeMode="contain"
                style={{ width: 20, height: 20 }}
              />
              <AppText style={{ color: "#666666" }}>
                {beforeDelims(userData?.drug_habits)}
              </AppText>
            </View>
          )}

          {userData?.smoke_habit && (
            <View style={styles.detailBox}>
              <FastImage
                source={smokeIcon}
                resizeMode="contain"
                style={{ width: 20, height: 20 }}
              />
              <AppText style={{ color: "#666666" }}>
                {beforeDelims(userData?.smoke_habits)}
              </AppText>
            </View>
          )}

          {userData?.drinking_alcohol && (
            <View style={styles.detailBox}>
              <FastImage
                source={drinkIcon}
                resizeMode="contain"
                style={{ width: 20, height: 20 }}
              />
              <AppText style={{ color: "#666666" }}>
                {beforeDelims(userData?.drinking_alcohol)}
              </AppText>
            </View>
          )}

          {userData?.smoke_weed && (
            <View style={styles.detailBox}>
              <FastImage
                source={weedIcon}
                resizeMode="contain"
                style={{ width: 20, height: 20 }}
              />
              <AppText style={{ color: "#666666" }}>
                {beforeDelims(userData?.smoke_weed)}
              </AppText>
            </View>
          )}
        </View>
        <View
          style={{ marginTop: 5, alignItems: "center", overflow: "hidden" }}
        >
          {(() => {
            const hero = extractUri(userData?.profile_photo) || getValidUri(userData?.profile_photo);
            return (
              <Image
                source={hero ? { uri: hero } : defaultUserPic}
                style={{ width: CARD_WIDTH * 0.85, height: 450, borderRadius: 40 }}
                resizeMode="cover"
                onError={(e) => console.log('RN Image hero load error:', hero, e?.nativeEvent)}
                onLoad={() => console.log('RN Image hero loaded:', hero)}
              />
            );
          })()}
          <View style={styles.bottomInfo}>
            <AppText
              color={WHITE}
              weight={Poppins_BOLD}
              type={TWENTY_FOUR}
              style={{ width: "60%", alignSelf: "center" }}
            >
              Get Someone who looks at you like
            </AppText>
          </View>
        </View>
        <View
          style={{
            backgroundColor: "#FFFFFF",
            marginTop: 10,
            marginHorizontal: 10,
            borderRadius: 20,
            marginBottom: 10,
          }}
        >
          {userData?.religion && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 20,
                borderBottomColor: "#EEEEEE",
                borderBottomWidth: 1,
                padding: 10,
              }}
            >
              <FastImage
                source={religionIcon}
                resizeMode="contain"
                style={{ width: 25, height: 25, marginLeft: 20 }}
                tintColor={colors.black}
              />
              <AppText type={THIRTEEN}>{userData?.religion}</AppText>
            </View>
          )}

          {userData?.hometown && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 20,
                borderBottomColor: "#EEEEEE",
                borderBottomWidth: 1,
                padding: 10,
              }}
            >
              <FastImage
                source={homeIcon}
                resizeMode="contain"
                style={{ width: 25, height: 25, marginLeft: 20 }}
                tintColor={colors.black}
              />
              <AppText type={THIRTEEN}>{userData?.hometown}</AppText>
            </View>
          )}

          {userData?.role_at_workplace && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 20,
                borderBottomColor: "#EEEEEE",
                borderBottomWidth: 1,
                padding: 10,
              }}
            >
              <FastImage
                source={professionIcon}
                resizeMode="contain"
                style={{ width: 25, height: 25, marginLeft: 20 }}
                tintColor={colors.black}
              />
              <AppText type={THIRTEEN}>{userData?.role_at_workplace}</AppText>
            </View>
          )}

          {userData?.ideal_relationship && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 20,
                borderBottomColor: "#EEEEEE",
                borderBottomWidth: 1,
                padding: 10,
              }}
            >
              <FastImage
                source={searchIcon}
                resizeMode="contain"
                style={{ width: 20, height: 20, marginLeft: 20 }}
                tintColor={colors.black}
              />
              <AppText type={THIRTEEN}>{userData?.ideal_relationship}</AppText>
            </View>
          )}

          {userData?.family_plans && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 20,
                borderBottomColor: "#EEEEEE",
                borderBottomWidth: 1,
                padding: 10,
              }}
            >
              <FastImage
                source={relationshipIcon}
                resizeMode="contain"
                style={{ width: 25, height: 25, marginLeft: 20 }}
                tintColor={colors.black}
              />
              <AppText type={THIRTEEN}>{userData?.family_plans}</AppText>
            </View>
          )}
        </View>
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default ProfileInfo;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f6f6",
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    overflow: "hidden",
    alignSelf: "center",
  },
  slide: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
  },
  dotsContainer: {
    position: "absolute",
    top: 12,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 50,
    height: 10,
    borderRadius: 10,
    // backgroundColor: "#DB8ACD",
    marginHorizontal: 3,
    borderWidth: 0.2,
    borderColor: "#FFFFFF33"
  },
  tagsRow: {
    position: "absolute",
    top: 10,
    left: 15,
    flexDirection: "row",
    gap: 10,
    // justifyContent: "space-between",
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  tagText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
  bottomInfo: {
    position: "absolute",
    bottom: 30,
    left: 15,
    right: 15,
  },
  status: {
    color: "white",
    fontSize: 14,
    marginBottom: 4,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    // top: 80,
    // left: 15,
    // right: 15,
  },
  name: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
  },
  iconRow: {
    // position: "absolute",
    // bottom: -70,
    // left: 10,
    // right: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    // paddingHorizontal: 90,
    alignItems: "center",
  },
  chatIcon: {
    // backgroundColor: "#2D5EFF",
    // padding: 12,
    // borderRadius: 25,
  },
  favoriteIcon: {
    // backgroundColor: "#3DD598",
    // padding: 12,
    // borderRadius: 25,
    bottom: 50,
    left: 2,
  },
  bottomBar: {
    height: 70,
    borderTopWidth: 1,
    borderColor: "#ddd",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    // padding: 14,
    alignItems: "center",
    marginTop: 20,
    paddingHorizontal: 20,
  },
  likesText: {
    fontSize: 12,
    color: "#fff",
    backgroundColor: "#0146AB",
    padding: 5,
    paddingHorizontal: 10,
    borderRadius: 15,
  },
  backButton: { fontSize: 30 },
  menuButton: { fontSize: 30 },
  detailBox: {
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    width: "20%",
    height: 60,
    alignItems: "center",
    gap: 8,
    borderRadius: 10,
  },
});
