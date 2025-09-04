import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import FastImage from "react-native-fast-image";
// import Icon from 'react-native-vector-icons/Feather';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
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

  console.log(superLikeList, "superLikeList");

  useEffect(() => {
    dispatch(getUserProfile());
    dispatch(getSuperlikeList());
  }, []);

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
      <KeyBoardAware contentContainerStyle={{ paddingBottom: 90 }}>
        {/* Back button */}
        <View style={styles.header}>
          <TouchableOpacity
            style={{
              width: 50,
              height: 50,
              // backgroundColor: colors.white,
              borderRadius: 50,
              alignItems: "center",
              justifyContent: "center",
              // alignSelf: "flex-end",
              marginHorizontal: 20,
              marginTop: 10,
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
              tintColor={colors.black}
            />
          </TouchableOpacity>
        </View>

        {/* Profile Image */}
        <TouchableOpacity style={styles.profileContainer} onPress={() => setShowImageModal(!showImageModal)}>
          <View style={{borderRadius: 80, overflow: "hidden", borderWidth: 5, borderColor: colors.white}}>
          <FastImage source={userProfile?.profile_photo ? {uri: userProfile?.profile_photo} : accountPic} style={styles.profileImage} resizeMode="cover" />
          </View>
        </TouchableOpacity>

       
        {/* Profile Checkmark */}
        <TouchableOpacity
          style={[styles.card, {marginTop: 20}]}
          onPress={() =>
            NavigationService.navigate(PROFILE_VERIFICATION_SCREEN)
          }
        >
          <View style={styles.cardLeft}>
            <View
              style={{
                backgroundColor: "#F1F1F1",
                height: 40,
                width: 40,
                borderRadius: 50,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FastImage
                source={verifiedIcon}
                resizeMode="contain"
                style={{ width: 20, height: 20 }}
              />
            </View>

            <View style={{ marginLeft: 10 }}>
              <Text style={styles.cardTitle}>Profile Checkmark</Text>
              <Text style={styles.cardSubtitle}>
                Stand out with a trusted badge
              </Text>
            </View>
          </View>
          <FastImage
            source={backIcons}
            resizeMode="contain"
            style={{
              width: 20,
              height: 22,
            }}
            tintColor={colors.black}
          />
        </TouchableOpacity>

        {/* Get Premium Plan */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: "#471749" }]}
          onPress={() => NavigationService.navigate(PREMIUM_SCREEN)}
        >
          <View style={styles.cardLeft}>
            <View
              style={{
                backgroundColor: "#1515151A",
                height: 40,
                width: 40,
                borderRadius: 50,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FastImage
                source={premiumPlanIcon}
                resizeMode="contain"
                style={{ width: 40, height: 40 }}
              />
            </View>
            <View style={{ marginLeft: 10 }}>
              <Text style={[styles.cardTitle, { color: "#fff" }]}>
                Get Premium Plan
              </Text>
              <Text style={[styles.cardSubtitle, { color: "#fff" }]}>
                Lorem Ipsum es simplemente el
              </Text>
            </View>
          </View>
          <FastImage
            source={backIcons}
            resizeMode="contain"
            style={{
              width: 20,
              height: 22,
            }}
            tintColor={colors.white}
          />
        </TouchableOpacity>

     
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 15,
            marginTop: 10,
            marginHorizontal: 10,
            marginBottom: 20,
          }}
        >
          {/* Menu Items */}
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item?.onPress}
            >
              <View style={styles.menuLeft}>
                <FastImage
                  source={item?.icon}
                  resizeMode="contain"
                  style={{
                    width: 20,
                    height: 20,
                  }}
                  tintColor={colors.black}
                />
                <Text style={styles.menuText}>{item.title}</Text>
              </View>
              <FastImage
                source={backIcons}
                resizeMode="contain"
                style={{
                  width: 15,
              height: 15,
                }}
                tintColor={'#666666'}
              />
            </TouchableOpacity>
          ))}
        </View>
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
  container: { flex: 1 },
  //   header: {padding: 16, alignItems: 'flex-start'},
  backButton: {
    backgroundColor: "#fff",
    borderRadius: 30,
    padding: 8,
  },
  profileContainer: { alignItems: "center" },
  profileImage: {
    width: 120,
    height: 120,
    // borderRadius: 90,
    // borderWidth: 3,
    // borderColor: "#fff",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 15,
    marginHorizontal: 15,
  },
  infoBox: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    width: "47%",
    // alignItems: 'center',
    flexDirection: "row",
    gap: 5,
  },
  iconCircle: {
    backgroundColor: "#FFF6E5",
    padding: 8,
    borderRadius: 50,
    marginBottom: 5,
  },
  infoTitle: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#000",
    textAlign: "center",
  },
  infoLink: { color: "#000", fontSize: 12, fontWeight: "bold", marginTop: 2 },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginHorizontal: 16,
    borderRadius: 15,
    marginTop: 10,
  },
  cardLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: "bold", color: colors.black },
  cardSubtitle: { fontSize: 12, color: "#666" },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // backgroundColor: '#fff',
    padding: 10,
    marginHorizontal: 16,
  },
  menuLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  menuText: { marginLeft: 10, fontSize: 13, color: "#000", fontFamily: poppinsMedium },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#000",
    paddingVertical: 12,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  chatIconContainer: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 6,
    position: "relative",
  },
  redDot: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    backgroundColor: "red",
    borderRadius: 4,
  },
});
