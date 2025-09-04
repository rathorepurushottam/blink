import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
} from "react-native";
import FastImage from "react-native-fast-image";
import {
  backIcons,
  privacyPolicyIcon,
  helpIcon,
  settingsIcon,
} from "../helper/images";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";
import AppText, { 
  FORTEEN, 
  Poppins_BOLD, 
  Poppins_MEDIUM, 
  SIXTEEN, 
  TWELVE,
  Poppins_SEMI_BOLD,
  EIGHTEEN 
} from "../common/AppText";
import AppSafeAreaView from "../common/AppSafeAreaView";
import KeyBoardAware from "../common/KeyBoardAware";
import { poppinsMedium, poppinsSemiBold, poppinsBold } from "../theme/typography";

export default function PrivacyPolicies() {
  const [expandedSection, setExpandedSection] = useState(null);

  const policyOptions = [
    {
      title: "Privacy Policy",
      icon: privacyPolicyIcon,
      onPress: () => {
        // In a real app, this would open the full privacy policy
        Linking.openURL('https://blink.com/privacy-policy');
      }
    },
    {
      title: "Terms of Service",
      icon: settingsIcon,
      onPress: () => {
        // In a real app, this would open the terms of service
        Linking.openURL('https://blink.com/terms-of-service');
      }
    },
    {
      title: "Community Guidelines",
      icon: helpIcon,
      onPress: () => {
        // In a real app, this would open community guidelines
        Linking.openURL('https://blink.com/community-guidelines');
      }
    },
    {
      title: "Cookie Policy",
      icon: privacyPolicyIcon,
      onPress: () => {
        // In a real app, this would open cookie policy
        Linking.openURL('https://blink.com/cookie-policy');
      }
    }
  ];

  const privacySections = [
    {
      title: "Information We Collect",
      content: "We collect information you provide directly to us, such as when you create an account, update your profile, or communicate with other users. This includes your name, email address, photos, and other profile information."
    },
    {
      title: "How We Use Your Information",
      content: "We use the information we collect to provide, maintain, and improve our services, including to process transactions, send you technical notices and support messages, and communicate with you about products, services, and promotional offers."
    },
    {
      title: "Information Sharing",
      content: "We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information with service providers who assist us in operating our platform."
    },
    {
      title: "Data Security",
      content: "We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure."
    },
    {
      title: "Your Rights",
      content: "You have the right to access, update, or delete your personal information. You can also opt-out of certain communications from us. Contact us if you have any questions about your rights or this policy."
    },
    {
      title: "Data Retention",
      content: "We retain your information for as long as your account is active or as needed to provide you services. We will delete or anonymize your information upon request, subject to legal requirements."
    }
  ];

  const toggleSection = (index) => {
    setExpandedSection(expandedSection === index ? null : index);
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
            Privacy & Policies
          </AppText>
          <View style={{ width: 50 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Introduction */}
          <View style={styles.introContainer}>
            <AppText type={FORTEEN} weight={Poppins_MEDIUM} style={styles.introText}>
              Your privacy is important to us. This policy explains how we collect, use, and protect your information when you use blink.
            </AppText>
            <AppText type={TWELVE} style={styles.lastUpdated}>
              Last updated: January 1, 2024
            </AppText>
          </View>

          {/* Quick Links */}
          <View style={styles.sectionContainer}>
            <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD} style={styles.sectionTitle}>
              Legal Documents
            </AppText>
            <View style={styles.policyContainer}>
              {policyOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.policyOption}
                  onPress={option.onPress}
                >
                  <View style={styles.policyLeft}>
                    <View style={styles.policyIconContainer}>
                      <FastImage
                        source={option.icon}
                        resizeMode="contain"
                        style={styles.policyIcon}
                        tintColor={colors.black}
                      />
                    </View>
                    <AppText weight={Poppins_MEDIUM} style={styles.policyTitle}>
                      {option.title}
                    </AppText>
                  </View>
                  <FastImage
                    source={backIcons}
                    resizeMode="contain"
                    style={styles.arrowIcon}
                    tintColor={'#666666'}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Privacy Policy Summary */}
          <View style={styles.sectionContainer}>
            <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD} style={styles.sectionTitle}>
              Privacy Policy Summary
            </AppText>
            <View style={styles.summaryContainer}>
              {privacySections.map((section, index) => (
                <View key={index} style={styles.summaryItem}>
                  <TouchableOpacity
                    style={styles.summaryHeader}
                    onPress={() => toggleSection(index)}
                  >
                    <AppText weight={Poppins_MEDIUM} style={styles.summaryTitle}>
                      {section.title}
                    </AppText>
                    <FastImage
                      source={backIcons}
                      resizeMode="contain"
                      style={[
                        styles.arrowIcon,
                        expandedSection === index && styles.arrowIconExpanded
                      ]}
                      tintColor={'#666666'}
                    />
                  </TouchableOpacity>
                  {expandedSection === index && (
                    <View style={styles.summaryContent}>
                      <AppText type={TWELVE} style={styles.summaryText}>
                        {section.content}
                      </AppText>
                    </View>
                  )}
                </View>
              ))}
            </View>
          </View>

          {/* Key Points */}
          <View style={styles.keyPointsContainer}>
            <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD} style={styles.sectionTitle}>
              Key Points
            </AppText>
            <View style={styles.keyPointsList}>
              <View style={styles.keyPoint}>
                <View style={styles.bullet} />
                <AppText type={TWELVE} style={styles.keyPointText}>
                  We never sell your personal information to third parties
                </AppText>
              </View>
              <View style={styles.keyPoint}>
                <View style={styles.bullet} />
                <AppText type={TWELVE} style={styles.keyPointText}>
                  You control what information appears on your profile
                </AppText>
              </View>
              <View style={styles.keyPoint}>
                <View style={styles.bullet} />
                <AppText type={TWELVE} style={styles.keyPointText}>
                  You can delete your account and data at any time
                </AppText>
              </View>
              <View style={styles.keyPoint}>
                <View style={styles.bullet} />
                <AppText type={TWELVE} style={styles.keyPointText}>
                  We use industry-standard security measures to protect your data
                </AppText>
              </View>
            </View>
          </View>

          {/* Contact */}
          <View style={styles.contactContainer}>
            <AppText type={TWELVE} style={styles.contactText}>
              Have questions about our privacy policy?
            </AppText>
            <TouchableOpacity
              onPress={() => Linking.openURL('mailto:privacy@blink.com')}
            >
              <AppText type={TWELVE} weight={Poppins_MEDIUM} style={styles.contactEmail}>
                Contact us at privacy@blink.com
              </AppText>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
    backgroundColor: colors.white,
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
  introContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
  },
  introText: {
    color: colors.black,
    lineHeight: 20,
    marginBottom: 10,
  },
  lastUpdated: {
    color: colors.lightGrey,
    fontStyle: "italic",
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    paddingHorizontal: 16,
    marginBottom: 10,
    color: colors.black,
  },
  policyContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 15,
  },
  policyOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5E5E5",
  },
  policyLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  policyIconContainer: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  policyIcon: {
    width: 20,
    height: 20,
  },
  policyTitle: {
    fontSize: 14,
    color: colors.black,
    fontFamily: poppinsMedium,
  },
  arrowIcon: {
    width: 15,
    height: 15,
  },
  arrowIconExpanded: {
    transform: [{ rotate: "90deg" }],
  },
  summaryContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 15,
  },
  summaryItem: {
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5E5E5",
  },
  summaryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 16,
  },
  summaryTitle: {
    fontSize: 14,
    color: colors.black,
    fontFamily: poppinsMedium,
    flex: 1,
    marginRight: 10,
  },
  summaryContent: {
    paddingHorizontal: 16,
    paddingBottom: 15,
  },
  summaryText: {
    color: colors.lightGrey,
    fontFamily: poppinsMedium,
    lineHeight: 18,
  },
  keyPointsContainer: {
    marginBottom: 20,
  },
  keyPointsList: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 15,
    padding: 16,
  },
  keyPoint: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#471749",
    marginTop: 6,
    marginRight: 12,
  },
  keyPointText: {
    flex: 1,
    color: colors.black,
    fontFamily: poppinsMedium,
    lineHeight: 18,
  },
  contactContainer: {
    alignItems: "center",
    marginVertical: 20,
    paddingHorizontal: 16,
  },
  contactText: {
    color: colors.lightGrey,
    fontFamily: poppinsMedium,
    textAlign: "center",
    marginBottom: 5,
  },
  contactEmail: {
    color: "#471749",
    fontFamily: poppinsSemiBold,
  },
});
