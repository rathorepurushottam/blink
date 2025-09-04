import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Linking,
} from "react-native";
import FastImage from "react-native-fast-image";
import {
  backIcons,
  helpIcon,
  searchIcon,
  messageIcon,
  chatIcon,
  youtubeIcon,
} from "../helper/images";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";
import AppText, { 
  FORTEEN, 
  Poppins_BOLD, 
  Poppins_MEDIUM, 
  SIXTEEN, 
  TWELVE,
  Poppins_SEMI_BOLD 
} from "../common/AppText";
import AppSafeAreaView from "../common/AppSafeAreaView";
import KeyBoardAware from "../common/KeyBoardAware";
import { poppinsMedium, poppinsSemiBold } from "../theme/typography";

export default function HelpCentre() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const faqData = [
    {
      question: "How do I create a profile?",
      answer: "To create a profile, tap 'Sign Up' on the welcome screen, enter your details, add photos, and complete your profile information. Make sure to verify your account for better visibility."
    },
    {
      question: "How does matching work?",
      answer: "Our matching algorithm considers your preferences, location, interests, and activity. Swipe right to like someone, left to pass. If you both like each other, it's a match!"
    },
    {
      question: "How can I improve my profile visibility?",
      answer: "Add multiple high-quality photos, complete all profile sections, verify your account, and stay active on the app. Premium features like Boost can also increase your visibility."
    },
    {
      question: "What are Super Likes?",
      answer: "Super Likes let someone know you're really interested in them. They'll see that you Super Liked them before they decide whether to swipe on your profile."
    },
    {
      question: "How do I report or block someone?",
      answer: "Go to their profile, tap the three dots menu, and select 'Report' or 'Block'. You can also report messages directly from the chat screen."
    },
    {
      question: "How do I delete my account?",
      answer: "Go to Settings > Account Preferences > Delete Account. Note that this action is permanent and cannot be undone."
    },
    {
      question: "Why am I not getting matches?",
      answer: "Try updating your photos, expanding your distance range, being more active, or adjusting your age preferences. Premium features can also help increase matches."
    },
    {
      question: "How do I cancel my subscription?",
      answer: "You can cancel your subscription through your device's app store settings (App Store for iOS or Google Play for Android) or contact our support team."
    }
  ];

  const supportOptions = [
    {
      title: "Contact Support",
      subtitle: "Get help from our team",
      icon: messageIcon,
      onPress: () => {
        // In a real app, this would open a support chat or form
        Linking.openURL('mailto:support@blink.com?subject=Help Request');
      }
    },
    {
      title: "Live Chat",
      subtitle: "Chat with us now",
      icon: chatIcon,
      onPress: () => {
        // In a real app, this would open live chat
        console.log("Opening live chat...");
      }
    },
    {
      title: "Video Tutorials",
      subtitle: "Watch how-to videos",
      icon: youtubeIcon,
      onPress: () => {
        // In a real app, this would open YouTube or video section
        Linking.openURL('https://youtube.com');
      }
    }
  ];

  const filteredFAQs = faqData.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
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
            Help Centre
          </AppText>
          <View style={{ width: 50 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchBar}>
              <FastImage
                source={searchIcon}
                resizeMode="contain"
                style={styles.searchIcon}
                tintColor={colors.lightGrey}
              />
              <TextInput
                style={styles.searchInput}
                placeholder="Search for help..."
                placeholderTextColor={colors.lightGrey}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
          </View>

          {/* Support Options */}
          <View style={styles.sectionContainer}>
            <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD} style={styles.sectionTitle}>
              Get Support
            </AppText>
            <View style={styles.supportContainer}>
              {supportOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.supportOption}
                  onPress={option.onPress}
                >
                  <View style={styles.supportLeft}>
                    <View style={styles.supportIconContainer}>
                      <FastImage
                        source={option.icon}
                        resizeMode="contain"
                        style={styles.supportIcon}
                        tintColor={colors.black}
                      />
                    </View>
                    <View>
                      <AppText weight={Poppins_MEDIUM} style={styles.supportTitle}>
                        {option.title}
                      </AppText>
                      <AppText type={TWELVE} style={styles.supportSubtitle}>
                        {option.subtitle}
                      </AppText>
                    </View>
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

          {/* FAQ Section */}
          <View style={styles.sectionContainer}>
            <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD} style={styles.sectionTitle}>
              Frequently Asked Questions
            </AppText>
            <View style={styles.faqContainer}>
              {filteredFAQs.map((faq, index) => (
                <View key={index} style={styles.faqItem}>
                  <TouchableOpacity
                    style={styles.faqQuestion}
                    onPress={() => toggleFAQ(index)}
                  >
                    <AppText weight={Poppins_MEDIUM} style={styles.faqQuestionText}>
                      {faq.question}
                    </AppText>
                    <FastImage
                      source={backIcons}
                      resizeMode="contain"
                      style={[
                        styles.arrowIcon,
                        expandedFAQ === index && styles.arrowIconExpanded
                      ]}
                      tintColor={'#666666'}
                    />
                  </TouchableOpacity>
                  {expandedFAQ === index && (
                    <View style={styles.faqAnswer}>
                      <AppText type={TWELVE} style={styles.faqAnswerText}>
                        {faq.answer}
                      </AppText>
                    </View>
                  )}
                </View>
              ))}
            </View>
          </View>

          {/* Contact Info */}
          <View style={styles.contactInfoContainer}>
            <AppText type={TWELVE} style={styles.contactInfoText}>
              Still need help? Contact us at:
            </AppText>
            <AppText type={TWELVE} weight={Poppins_MEDIUM} style={styles.contactEmail}>
              support@blink.com
            </AppText>
            <AppText type={TWELVE} style={styles.contactInfoText}>
              We typically respond within 24 hours
            </AppText>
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
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 45,
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: poppinsMedium,
    color: colors.black,
  },
  sectionContainer: {
    marginBottom: 25,
  },
  sectionTitle: {
    paddingHorizontal: 16,
    marginBottom: 10,
    color: colors.black,
  },
  supportContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 15,
  },
  supportOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5E5E5",
  },
  supportLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  supportIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: "#F1F1F1",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  supportIcon: {
    width: 20,
    height: 20,
  },
  supportTitle: {
    fontSize: 14,
    color: colors.black,
    fontFamily: poppinsMedium,
  },
  supportSubtitle: {
    color: colors.lightGrey,
    fontFamily: poppinsMedium,
    marginTop: 2,
  },
  arrowIcon: {
    width: 15,
    height: 15,
  },
  arrowIconExpanded: {
    transform: [{ rotate: "90deg" }],
  },
  faqContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 15,
  },
  faqItem: {
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5E5E5",
  },
  faqQuestion: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 16,
  },
  faqQuestionText: {
    fontSize: 14,
    color: colors.black,
    fontFamily: poppinsMedium,
    flex: 1,
    marginRight: 10,
  },
  faqAnswer: {
    paddingHorizontal: 16,
    paddingBottom: 15,
  },
  faqAnswerText: {
    color: colors.lightGrey,
    fontFamily: poppinsMedium,
    lineHeight: 18,
  },
  contactInfoContainer: {
    alignItems: "center",
    marginVertical: 20,
    paddingHorizontal: 16,
  },
  contactInfoText: {
    color: colors.lightGrey,
    fontFamily: poppinsMedium,
    textAlign: "center",
    marginBottom: 5,
  },
  contactEmail: {
    color: "#471749",
    fontFamily: poppinsSemiBold,
    marginBottom: 5,
  },
});
