import React, { useCallback, useRef, useState } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  PanResponder,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import PagerView from 'react-native-pager-view';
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
const CARD_HEIGHT = height * 0.65;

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
  const onMomentumEnd = useCallback((e) => {
    try {
      const x = e?.nativeEvent?.contentOffset?.x || 0;
      const index = Math.round(x / CARD_WIDTH);
      if (!Number.isNaN(index)) setActiveIndex(index);
    } catch (err) {}
  }, []);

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


  const primaryText = userData?.first_name || "Profile";
  const locationText = userData?.location?.city || "Unknown";

  const highlightCards = [
    { icon: birthdayIcon, label: `${calculateAge(userData?.date_of_birth)} yrs` },
    { icon: genderIcon, label: userData?.gender },
    { icon: scaleIcon, label: userData?.user_height },
    { icon: magnetIcon, label: beforeDelims(userData?.sexualOrientation) },
    userData?.drinking_alcohol && { icon: drinkIcon, label: beforeDelims(userData?.drinking_alcohol) },
    userData?.smoke_habits && { icon: smokeIcon, label: beforeDelims(userData?.smoke_habits) },
    userData?.smoke_weed && { icon: weedIcon, label: beforeDelims(userData?.smoke_weed) },
    userData?.drug_habits && { icon: medicineIcon, label: beforeDelims(userData?.drug_habits) },
  ].filter(Boolean);

  const profileFacts = [
    userData?.religion && { icon: religionIcon, label: userData?.religion },
    userData?.hometown && { icon: homeIcon, label: userData?.hometown },
    userData?.role_at_workplace && { icon: professionIcon, label: userData?.role_at_workplace },
    userData?.ideal_relationship && { icon: searchIcon, label: userData?.ideal_relationship },
    userData?.family_plans && { icon: relationshipIcon, label: userData?.family_plans },
  ].filter(Boolean);

  const hero = extractUri(userData?.profile_photo) || getValidUri(userData?.profile_photo);

  return (
    <AppSafeAreaView>
      <KeyBoardAware>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backBtn} onPress={() => NavigationService.goBack()}>
              <FastImage
                source={backIcons}
                resizeMode="contain"
                tintColor={colors.black}
                style={styles.backIcon}
              />
            </TouchableOpacity>
            <FastImage source={appIcon} style={styles.logo} />
          </View>

          <View style={styles.card}>
            {images?.length > 0 && (
              <View {...panResponder.panHandlers}>
                <PagerView
                  style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
                  initialPage={0}
                  onPageSelected={(e) => setActiveIndex(e?.nativeEvent?.position || 0)}
                >
                  {images.map((item, idx) => (
                    <View key={`${item || "placeholder"}-${idx}`} style={[styles.slide, { width: CARD_WIDTH, height: CARD_HEIGHT }]}>
                      <FastImage
                        source={item ? { uri: item } : defaultUserPic}
                        style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
                        resizeMode={FastImage.resizeMode.cover}
                      />
                      <LinearGradient
                        colors={["#00000000", "#00000099", "#000000cc"]}
                        style={styles.imageOverlay}
                      />
                    </View>
                  ))}
                </PagerView>
                {images.length > 1 && (
                  <View style={styles.dotsContainer}>
                    {images.map((_, idx) => (
                      <View
                        key={`dot-${idx}`}
                        style={[
                          styles.dot,
                          { opacity: activeIndex === idx ? 1 : 0.35 },
                        ]}
                      />
                    ))}
                  </View>
                )}

                <View style={styles.topBadgeRow}>
                  <View style={styles.badge}>
                    <FastImage source={verifiedIcon} style={{ width: 14, height: 14 }} tintColor={WHITE} />
                    <Text style={styles.badgeText}>Verified</Text>
                  </View>
                  <View style={styles.badgeMuted}>
                    <Text style={styles.badgeMutedText}>Premium theme</Text>
                  </View>
                </View>

                <View style={styles.heroFooter}>
                  <View>
                    <Text style={styles.name}>
                      {primaryText}
                      {userData?.date_of_birth ? `, ${calculateAge(userData?.date_of_birth)}` : ""}
                    </Text>
                    <Text style={styles.subLabel}>{locationText}</Text>
                  </View>
                  <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.actionBtn} onPress={() => handleGiveSuperLike(userData?._id)}>
                      <FastImage source={superLikeIcon} resizeMode="contain" style={styles.actionIcon} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionBtn} onPress={() => handleSwipeRight(userData?._id)}>
                      <FastImage source={likeIcon} resizeMode="contain" style={styles.actionIcon} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          </View>

          {userData?.user_bio && (
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>About</Text>
              <Text style={styles.bodyText}>{userData?.user_bio}</Text>
            </View>
          )}

          {highlightCards.length > 0 && (
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>Basics</Text>
              <View style={styles.infoGrid}>
                {highlightCards.map((item, idx) => (
                  <View key={`${item.label}-${idx}`} style={styles.infoChip}>
                    <FastImage source={item.icon} resizeMode="contain" style={styles.infoIcon} />
                    <Text style={styles.infoText}>{item.label}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {hero && (
            <View style={styles.sectionCard}>
              <FastImage
                source={{ uri: hero }}
                style={styles.heroImage}
                resizeMode={FastImage.resizeMode.cover}
              />
            </View>
          )}

          {profileFacts.length > 0 && (
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>More about {primaryText}</Text>
              {profileFacts.map((item, idx) => (
                <View key={`${item.label}-${idx}`} style={styles.factRow}>
                  <FastImage source={item.icon} resizeMode="contain" style={styles.factIcon} />
                  <Text style={styles.factText}>{item.label}</Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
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
  scroll: {
    paddingBottom: 32,
    paddingHorizontal: 16,
    gap: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },
  backBtn: {
    height: 42,
    width: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 21,
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  backIcon: { width: 18, height: 18, transform: [{ rotateX: "180deg" }, { rotateY: "3rad" }] },
  logo: { width: 30, height: 30 },
  card: {
    width: CARD_WIDTH,
    borderRadius: 24,
    overflow: "hidden",
    alignSelf: "center",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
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
    width: 22,
    height: 6,
    borderRadius: 6,
    backgroundColor: "#DB8ACD",
    marginHorizontal: 4,
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  topBadgeRow: {
    position: "absolute",
    top: 12,
    left: 12,
    right: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#30cfd0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: { color: WHITE, fontWeight: "700", fontSize: 12 },
  badgeMuted: {
    backgroundColor: "#FFFFFFAA",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeMutedText: { color: "#1c1c1c", fontWeight: "600", fontSize: 12 },
  heroFooter: {
    position: "absolute",
    bottom: 18,
    left: 16,
    right: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: { color: WHITE, fontSize: 26, fontWeight: "700" },
  subLabel: { color: "#FFFFFFCC", marginTop: 4, fontSize: 13 },
  actionRow: { flexDirection: "row", gap: 10 },
  actionBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  actionIcon: { width: 28, height: 28 },
  sectionCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1c1c1c",
    marginBottom: 8,
  },
  bodyText: { color: "#333", lineHeight: 20, fontSize: 14 },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  infoChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: "#F7F7FA",
    borderRadius: 12,
    flexBasis: "48%",
  },
  infoIcon: { width: 18, height: 18 },
  infoText: { color: "#1c1c1c", fontSize: 13, fontWeight: "600" },
  heroImage: {
    width: "100%",
    height: 280,
    borderRadius: 14,
  },
  factRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  factIcon: { width: 20, height: 20 },
  factText: { color: "#222", fontSize: 14, fontWeight: "600" },
});
