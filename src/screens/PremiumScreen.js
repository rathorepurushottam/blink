// BoostScreen.js
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Dimensions,
  Animated,
} from "react-native";
import FastImage from "react-native-fast-image";
import {
  benefitIcon,
  boostIcon,
  getSuperLikeIcon,
  premiumBackImage,
  premiumImage,
  premiumPlanIcon,
  unionImage,
} from "../helper/images";
import LinearGradient from "react-native-linear-gradient";
import AppSafeAreaView from "../common/AppSafeAreaView";
import KeyBoardAware from "../common/KeyBoardAware";
import AppText, {
  FORTEEN,
  Poppins_BOLD,
  Poppins_SEMI_BOLD,
  TWENTY_FIVE,
} from "../common/AppText";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";

const { width } = Dimensions.get("window");

const PremiumScreen = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Default middle
  const [planType, setPlanType] = useState('Basic');
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleScroll = (event) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / (width * 0.65)
    );
    setActiveIndex(1);
  };

  return (
    <AppSafeAreaView style={styles.container} statusColor={'#F6DFF3'}>
      <KeyBoardAware>
        {/* Header */}
        <View style={styles.header}>
          <FastImage
            source={premiumBackImage}
            style={{ width: "100%", height: 180 }}
            resizeMode="contain"
          />
          <FastImage
            source={premiumImage}
            style={{ width: 60, height: 60, position: "absolute", bottom: 90 }}
            resizeMode="contain"
          />
          <AppText
            style={{ color: "#FFFFFF", position: "absolute", top: 20 }}
            type={TWENTY_FIVE}
            weight={Poppins_BOLD}
          >
            Find the one who {"\n"}
            truly gets you
          </AppText>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              width: "100%",
              marginTop: 30,
              alignItems: "center",
            }}
          >
            <TouchableOpacity onPress={() => setPlanType('Basic')} style={planType === "Basic" && styles.selectedPlan}>
              <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD}>
                Basic
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setPlanType('Plus')} style={planType === "Plus" && styles.selectedPlan}>
              <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD}>
                Plus
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setPlanType('Pro')} style={planType === "Pro" && styles.selectedPlan}>
              <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD}>
                Pro
              </AppText>
            </TouchableOpacity>
          </View>
        </View>

        {/* Plan Slider */}
        <FlatList
          data={plans}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={width * 0.65}
          decelerationRate="fast"
          contentContainerStyle={{
            paddingHorizontal: 10,
            marginVertical: 10,
          }}
          onMomentumScrollEnd={handleScroll}
          renderItem={({ item, index }) => {
            const isActive = index === activeIndex;
            return (
              <View
                style={[
                  styles.planCard,
                  isActive ? styles.activeCard : styles.inactiveCard,
                ]}
              >
                <Text style={styles.planTitle}>{item.title}</Text>
                <Text style={styles.planPrice}>
                  {item.price}
                  {index !== 0 && (
                    <Text style={{ fontSize: 15, fontWeight: "400" }}>
                      / week
                    </Text>
                  )}
                </Text>
                {item.popular && (
                  <View style={styles.mostPopular}>
                    <Text style={styles.mostPopularText}>Most Popular</Text>
                  </View>
                )}
              </View>
            );
          }}
        />

        {/* Benefits */}
        <View style={styles.benefitsContainer}>
          {benefits.map((item, index) => (
            <View key={index} style={styles.benefitRow}>
              <FastImage
                source={benefitIcon}
                style={{ width: 16, height: 16, marginTop: 2 }}
                resizeMode="center"
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.benefitTitle}>{item.title}</Text>
                <Text style={styles.benefitDesc}>{item.desc}</Text>
              </View>
            </View>
          ))}
        </View>
        <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
          {/* Boost Button */}
          <TouchableOpacity style={styles.boostBtn}>
            <Text style={styles.boostBtnText}>Get Premium – INR 60</Text>
          </TouchableOpacity>

          {/* Not Now */}
          <TouchableOpacity style={styles.notNowBtn} onPress={() => NavigationService.goBack()}>
            <Text style={styles.notNowText}>Not Now</Text>
          </TouchableOpacity>
        </View>
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

const plans = [
  { title: "1 Week", price: "INR 149" },
  { title: "1 month", price: "INR 60", popular: true },
  { title: "3 month", price: "INR 50" },
  { title: "6 month", price: "INR 40" },
];

const benefits = [
  {
    title: "Top Placement in Feeds",
    desc: "Be the first profile users see in Discover, Likes, and Explore.",
  },
  {
    title: "5x More Profile Views",
    desc: "Increased visibility means more swipes and more potential matches.",
  },
  {
    title: "Priority in Search Results",
    desc: "Appear higher when users filter by interests, age, or location.",
  },
  {
    title: "30 Minutes of Fame",
    desc: "Stay in the spotlight for half an hour – real-time exposure, real results.",
  },
  {
    title: "Smart Timing Boost (Optional)",
    desc: "Automatically activate Boost when your ideal audience is most active.",
  },
  {
    title: "Live Match Surge Tracker",
    desc: "Watch your views, likes, and matches roll in — updated in real time.",
  },
  {
    title: "Boost Streak Bonus",
    desc: "Boost multiple times in a week to unlock Superlike or Visibility bonuses.",
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
    // padding: 20,
    paddingHorizontal: 20,
    // paddingTop: 20,
    backgroundColor: "#F6DFF3",
  },
  iconWrapper: {
    backgroundColor: "#FADBA5",
    padding: 15,
    borderRadius: 50,
    marginBottom: 15,
  },
  icon: {
    fontSize: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#4A3B1C",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#151515",
    textAlign: "center",
    marginTop: 20,
    lineHeight: 20,
    fontWeight: "600",
  },
  planCard: {
    width: width * 0.35,
    marginHorizontal: 10,
    borderRadius: 15,
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    // alignItems: "center",
    // justifyContent: "center",
  },
  inactiveCard: {
    borderWidth: 1,
    borderColor: "#ddd",
    // transform: [{ scale: 0.9 }],
  },
  activeCard: {
    borderWidth: 1,
    borderColor: "#ddd",
    // transform: [{ scale: 1.05 }],
    elevation: 8, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  planTitle: {
    fontSize: 16,
    fontWeight: "300",
    color: "#000",
  },
  planPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
    marginTop: 8,
    // textAlign: "center",
  },
  mostPopular: {
    marginTop: 10,
    backgroundColor: "#E7F8E9",
    borderRadius: 20,
    paddingHorizontal: 5,
    paddingVertical: 5,
  },
  mostPopularText: {
    fontSize: 10,
    color: "#3BAA4A",
    fontWeight: "500",
    textAlign: "center"
  },
  benefitsContainer: {
    marginTop: 10,
    padding: 20,
  },
  benefitRow: {
    flexDirection: "row",
    marginBottom: 15,
    gap: 10,
    // alignItems: "flex-start",
  },
  check: {
    fontSize: 16,
    color: "green",
    marginRight: 10,
    marginTop: 2,
  },
  benefitTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
  },
  benefitDesc: {
    fontSize: 13,
    color: "#000",
    marginTop: 3,
  },
  boostBtn: {
    backgroundColor: "#471749",
    paddingVertical: 16,
    borderRadius: 12,
    // marginTop: 25,
    alignItems: "center",
  },
  boostBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  notNowBtn: {
    marginTop: 15,
    backgroundColor: "#f2f2f2",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  notNowText: {
    color: "#555",
    fontSize: 15,
    fontWeight: "500",
  },
  selectedPlan: {
    backgroundColor: colors.white,
    // padding: 10,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    elevation: 3,
    width: 50,
    height: 40,
    justifyContent: "center",
    alignItems: "center"
  },
});

export default PremiumScreen;
