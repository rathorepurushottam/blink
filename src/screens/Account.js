import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import FastImage from "react-native-fast-image";
import LinearGradient from "react-native-linear-gradient";
import {
  AccountIcon,
  accountPic,
  backIcons,
  getBoostIcon,
  getLikeIcon,
  helpIcon,
  logoutIcon,
  paymentIcon,
  premiumPlanIcon,
  privacyPolicyIcon,
  settingsIcon,
  verifiedIcon,
  vipBadgeIcon,
} from "../helper/images";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";
import AppText, { FORTEEN, Poppins_BOLD } from "../common/AppText";
import AppSafeAreaView from "../common/AppSafeAreaView";
import KeyBoardAware from "../common/KeyBoardAware";
import {
  BOOST_SCREEN,
  EDIT_PROFILE_SCREEN,
  EXECUTIVE_SCREEN,
  PAYMENT_METHODS_SCREEN,
  PREMIUM_SCREEN,
  PROFILE_VERIFICATION_SCREEN,
  SUPERLIKE_SCREEN,
  SETTINGS_SCREEN,
  HELP_CENTRE_SCREEN,
  PRIVACY_POLICIES_SCREEN,
} from "../navigation/routes";
import { userLogout } from "../actions/authActions";
import { useDispatch, useSelector } from "react-redux";
import { getSuperlikeList, getUserProfile } from "../actions/profieActions";
import LogoutModal from "../common/LogoutModal";
import { poppinsMedium } from "../theme/typography";
import ProfilePictureModal from "../common/ProfilePictureModal";
import { BASE_URL } from "../helper/utility";

export default function Account() {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const userProfile = useSelector((state) => state.profile.userProfile);
  const superLikeList = useSelector((state) => state.profile.superLikeList);

  useEffect(() => {
    dispatch(getUserProfile());
    dispatch(getSuperlikeList());
  }, []);

  const fullName = useMemo(() => {
    const first = userProfile?.first_name || "";
    const last = userProfile?.last_name || "";
    const name = `${first} ${last}`.trim();
    return name || "Your Profile";
  }, [userProfile]);

  const profileSubText = useMemo(() => {
    if (userProfile?.email) return userProfile.email;
    return "";
  }, [userProfile]);

  const menuItems = [
    {
      title: "Your Profile",
      icon: AccountIcon,
      onPress: () => NavigationService.navigate(EDIT_PROFILE_SCREEN),
    },
    { title: "Payment Methods", icon: paymentIcon, onPress: () => NavigationService.navigate(PAYMENT_METHODS_SCREEN) },
    { title: "Settings", icon: settingsIcon, onPress: () => NavigationService.navigate(SETTINGS_SCREEN) },
    { title: "Help Center", icon: helpIcon, onPress: () => NavigationService.navigate(HELP_CENTRE_SCREEN) },
    { title: "Privacy Policy", icon: privacyPolicyIcon, onPress: () => NavigationService.navigate(PRIVACY_POLICIES_SCREEN) },
    {
      title: "Logout",
      icon: logoutIcon,
      onPress: () => setShowModal(true),
    },
  ];

  return (
    <AppSafeAreaView style={styles.container}>
      <KeyBoardAware contentContainerStyle={styles.content}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => NavigationService.goBack()}>
              <FastImage source={backIcons} resizeMode="contain" tintColor={colors.black} style={styles.backIcon} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Profile</Text>
            <View style={{ width: 42 }} />{/* spacer */}
          </View>

          {/* Profile card */}
          <LinearGradient
            colors={["#471749", "#2c0f34"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.profileCard}
          >
            <TouchableOpacity onPress={() => setShowImageModal(!showImageModal)} activeOpacity={0.9}>
              <View style={styles.profileImageWrap}>
                <FastImage
                  source={userProfile?.profile_photo ? { uri: userProfile?.profile_photo } : accountPic}
                  style={styles.profileImage}
                  resizeMode="cover"
                />
              </View>
            </TouchableOpacity>
            <View style={styles.profileMeta}>
              <Text style={styles.profileName}>{fullName}</Text>
              {profileSubText ? <Text style={styles.profileSub}>{profileSubText}</Text> : null}
              <View style={styles.badgeRow}>
                <View style={styles.badgePrimary}>
                  <FastImage source={verifiedIcon} resizeMode="contain" style={styles.badgeIcon} />
                  <Text style={styles.badgeText}>Verified</Text>
                </View>
                <View style={styles.badgeMuted}>
                  <FastImage source={vipBadgeIcon} resizeMode="contain" style={styles.badgeIconMuted} />
                  <Text style={styles.badgeMutedText}>Premium theme</Text>
                </View>
              </View>
            </View>
          </LinearGradient>

          {/* Quick stats */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <FastImage source={getLikeIcon} style={styles.statIcon} resizeMode="contain" />
              <View>
                <Text style={styles.statValue}>{superLikeList?.length ?? 0}</Text>
                <Text style={styles.statLabel}>Super Likes</Text>
              </View>
            </View>
            <View style={styles.statCard}>
              <FastImage source={getBoostIcon} style={styles.statIcon} resizeMode="contain" />
              <View>
                <Text style={styles.statValue}>Boost</Text>
                <Text style={styles.statLabel}>Get noticed</Text>
              </View>
            </View>
          </View>

          {/* Feature cards */}
          <View style={styles.featureStack}>
            <TouchableOpacity style={styles.featureCard} onPress={() => NavigationService.navigate(PROFILE_VERIFICATION_SCREEN)}>
              <View style={styles.featureLeft}>
                <View style={styles.featureIconWrap}>
                  <FastImage source={verifiedIcon} resizeMode="contain" style={styles.featureIcon} />
                </View>
                <View>
                  <Text style={styles.featureTitle}>Profile Checkmark</Text>
                  <Text style={styles.featureSubtitle}>Stand out with a trusted badge</Text>
                </View>
              </View>
              <FastImage source={backIcons} resizeMode="contain" style={styles.chevron} tintColor={colors.black} />
            </TouchableOpacity>

          </View>

          {/* Menu */}
          <View style={styles.menuCard}>
            {menuItems.map((item, index) => (
              <React.Fragment key={index}>
                <TouchableOpacity style={styles.menuItem} onPress={item?.onPress}>
                  <View style={styles.menuLeft}>
                    <FastImage source={item?.icon} resizeMode="contain" style={styles.menuIcon} tintColor={colors.black} />
                    <Text style={styles.menuText}>{item.title}</Text>
                  </View>
                  <FastImage source={backIcons} resizeMode="contain" style={styles.menuChevron} tintColor={"#666666"} />
                </TouchableOpacity>
                {index !== menuItems.length - 1 && <View style={styles.divider} />}
              </React.Fragment>
            ))}
          </View>
        </ScrollView>
      </KeyBoardAware>
      <LogoutModal visible={showModal} onClose={() => setShowModal(false)} />
      <ProfilePictureModal
        visible={showImageModal}
        onClose={() => setShowImageModal(false)}
        imageUrl={userProfile?.profile_photo}
      />
    </AppSafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f7f7f9" },
  content: { paddingBottom: 120 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: { fontSize: 18, fontWeight: "700", color: colors.black },
  backButton: {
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
  profileCard: {
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  profileImageWrap: {
    borderRadius: 60,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: "#ffffff55",
  },
  profileImage: {
    width: 110,
    height: 110,
  },
  profileMeta: { flex: 1 },
  profileName: { color: colors.white, fontSize: 22, fontWeight: "700" },
  profileSub: { color: "#f3e8ff", marginTop: 4, fontSize: 13 },
  badgeRow: { flexDirection: "row", gap: 10, marginTop: 10, flexWrap: "wrap" },
  badgePrimary: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "#30cfd0",
    borderRadius: 16,
  },
  badgeMuted: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "#ffffff22",
    borderRadius: 16,
  },
  badgeIcon: { width: 16, height: 16, tintColor: colors.white },
  badgeIconMuted: { width: 16, height: 16, tintColor: colors.white },
  badgeText: { color: colors.white, fontWeight: "700", fontSize: 12 },
  badgeMutedText: { color: "#f0e6ff", fontWeight: "600", fontSize: 12 },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 16,
    marginTop: 16,
    flexWrap: "wrap",
  },
  statCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 12,
    flex: 1,
    minWidth: "30%",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  statIcon: { width: 28, height: 28 },
  statValue: { color: colors.black, fontSize: 16, fontWeight: "700" },
  statLabel: { color: "#777", fontSize: 12, marginTop: 2 },
  featureStack: { gap: 10, marginTop: 16, paddingHorizontal: 12 },
  featureCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 16,
    marginHorizontal: 4,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  featureLeft: { flexDirection: "row", alignItems: "center", gap: 12, flex: 1 },
  featureIconWrap: {
    backgroundColor: "#f1f1f1",
    height: 44,
    width: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  featureIcon: { width: 22, height: 22 },
  featureIconLarge: { width: 30, height: 30 },
  featureTitle: { fontSize: 16, fontWeight: "700", color: colors.black },
  featureSubtitle: { fontSize: 12, color: "#666" },
  premiumCard: { backgroundColor: "#471749" },
  premiumIconWrap: { backgroundColor: "#1515151A" },
  featureTitleLight: { color: "#fff" },
  featureSubtitleLight: { color: "#f0e6ff" },
  chevron: { width: 18, height: 18 },
  menuCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginTop: 18,
    marginHorizontal: 12,
    marginBottom: 24,
    paddingVertical: 4,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  menuLeft: { flexDirection: "row", alignItems: "center", gap: 12, flex: 1 },
  menuIcon: { width: 22, height: 22 },
  menuText: { fontSize: 14, color: "#000", fontFamily: poppinsMedium },
  menuChevron: { width: 14, height: 14 },
  divider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginHorizontal: 16,
  },
});
