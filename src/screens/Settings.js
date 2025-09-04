import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
} from "react-native";
import FastImage from "react-native-fast-image";
import {
  backIcons,
  settingsIcon,
  AccountIcon,
  locationIcon,
  privacyPolicyIcon,
  helpIcon,
} from "../helper/images";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";
import AppText, { FORTEEN, Poppins_BOLD, Poppins_MEDIUM, SIXTEEN } from "../common/AppText";
import AppSafeAreaView from "../common/AppSafeAreaView";
import KeyBoardAware from "../common/KeyBoardAware";
import { poppinsMedium } from "../theme/typography";

export default function Settings() {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [locationServices, setLocationServices] = useState(true);
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [allowMessagePreviews, setAllowMessagePreviews] = useState(true);

  const settingsOptions = [
    {
      title: "Account Preferences",
      icon: AccountIcon,
      onPress: () => {},
      type: "navigation"
    },
    {
      title: "Push Notifications",
      icon: settingsIcon,
      value: pushNotifications,
      onToggle: setPushNotifications,
      type: "toggle"
    },
    {
      title: "Email Notifications",
      icon: settingsIcon,
      value: emailNotifications,
      onToggle: setEmailNotifications,
      type: "toggle"
    },
    {
      title: "Location Services",
      icon: locationIcon,
      value: locationServices,
      onToggle: setLocationServices,
      type: "toggle"
    },
    {
      title: "Show Online Status",
      icon: AccountIcon,
      value: showOnlineStatus,
      onToggle: setShowOnlineStatus,
      type: "toggle"
    },
    {
      title: "Message Previews",
      icon: settingsIcon,
      value: allowMessagePreviews,
      onToggle: setAllowMessagePreviews,
      type: "toggle"
    },
    {
      title: "Privacy Settings",
      icon: privacyPolicyIcon,
      onPress: () => {},
      type: "navigation"
    },
    {
      title: "Blocked Users",
      icon: AccountIcon,
      onPress: () => {},
      type: "navigation"
    },
  ];

  const renderSettingItem = (item, index) => {
    if (item.type === "toggle") {
      return (
        <View key={index} style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <View style={styles.iconContainer}>
              <FastImage
                source={item.icon}
                resizeMode="contain"
                style={styles.iconStyle}
                tintColor={colors.black}
              />
            </View>
            <AppText style={styles.settingText} weight={Poppins_MEDIUM}>
              {item.title}
            </AppText>
          </View>
          <Switch
            value={item.value}
            onValueChange={item.onToggle}
            trackColor={{ false: "#767577", true: "#471749" }}
            thumbColor={item.value ? "#ffffff" : "#f4f3f4"}
          />
        </View>
      );
    }

    return (
      <TouchableOpacity
        key={index}
        style={styles.settingItem}
        onPress={item.onPress}
      >
        <View style={styles.settingLeft}>
          <View style={styles.iconContainer}>
            <FastImage
              source={item.icon}
              resizeMode="contain"
              style={styles.iconStyle}
              tintColor={colors.black}
            />
          </View>
          <AppText style={styles.settingText} weight={Poppins_MEDIUM}>
            {item.title}
          </AppText>
        </View>
        <FastImage
          source={backIcons}
          resizeMode="contain"
          style={styles.arrowIcon}
          tintColor={'#666666'}
        />
      </TouchableOpacity>
    );
  };

  return (
    <AppSafeAreaView style={styles.container}>
      <KeyBoardAware contentContainerStyle={{ paddingBottom: 90 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => NavigationService.goBack()}
          >
            <FastImage
              source={backIcons}
              resizeMode="contain"
              style={styles.backButtonIcon}
            />
          </TouchableOpacity>
          <AppText type={SIXTEEN} weight={Poppins_BOLD} style={styles.headerTitle}>
            Settings
          </AppText>
          <View style={{ width: 50 }} />
        </View>

        {/* Settings List */}
        <View style={styles.settingsContainer}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {settingsOptions.map((item, index) => renderSettingItem(item, index))}
          </ScrollView>
        </View>

        {/* App Info */}
        <View style={styles.appInfoContainer}>
          <AppText style={styles.appInfoText}>
            Version 1.0.0
          </AppText>
          <AppText style={styles.appInfoText}>
            © 2024 blink. All rights reserved.
          </AppText>
        </View>
      </KeyBoardAware>
    </AppSafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#F5F5F5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  backButton: {
    width: 50,
    height: 50,
    // backgroundColor: colors.white,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonIcon: {
    width: 20,
    height: 20,
    transform: [{ rotateX: "180deg" }, { rotateY: "3rad" }],
  },
  headerTitle: {
    color: colors.black,
  },
  settingsContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 15,
    paddingVertical: 5,
    flex: 1,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5E5E5",
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  settingText: {
    fontSize: 14,
    color: colors.black,
    fontFamily: poppinsMedium,
    flex: 1,
  },
  arrowIcon: {
    width: 15,
    height: 15,
  },
  appInfoContainer: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 10,
  },
  appInfoText: {
    fontSize: 12,
    color: colors.lightGrey,
    fontFamily: poppinsMedium,
    marginBottom: 2,
  },
});
