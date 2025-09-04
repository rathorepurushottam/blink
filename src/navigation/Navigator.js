import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import NavigationService from "./NavigationService";
import {
  ADD_IMAGE_PROMPT_SCREEN,
  AUTHSTACK,
  BASIC_INFO_SCREEN,
  BOOST_SCREEN,
  BOTTOM_NAVIGATION_STACK,
  CHAT_SCREEN,
  DATING_INTENSION_INFO_SCREEN,
  EDIT_PROFILE_SCREEN,
  EDUCATION_INFO_SCREEN,
  ETHINCITY_INFO_SCREEN,
  EXECUTIVE_SCREEN,
  FAMILY_INFO_SCREEN,
  FORGOT_OTP_SCREEN,
  FORGOT_SCREEN,
  GENDER_INFO_SCREEN,
  HELP_CENTRE_SCREEN,
  HOBBIES_INFO_SCREEN,
  HOMETOWN_INFO_SCREEN,
  INTERESTED_GENDER_INFO_SCREEN,
  LANGUAGE_INFO_SCREEN,
  LIFESTYLE_INFO_SCREEN,
  LOCATION_INO_SCREEN,
  LOGIN_SCREEN,
  LOOKING_TO_MEET_INFO_SCREEN,
  MOBILE_OTP_SCREEN,
  PAYMENT_METHODS_SCREEN,
  PETS_INFO_SCREEN,
  POLITICAL_INFO_SCREEN,
  PREMIUM_SCREEN,
  PRIVACY_POLICIES_SCREEN,
  PROFESSION_INFO_SCREEN,
  PROFILE_INFO_SCREEN,
  PROFILE_VERIFICATION_SCREEN,
  PRONOUNS_INFO_SCREEN,
  REGISTER_SCREEN,
  REGISTER_WITH_PHONE,
  RELATIONSHIP_TYPE_INFO_SCREEN,
  RELIGION_INFO_SCREEN,
  RESET_PASSWORD_SCREEN,
  SETTINGS_SCREEN,
  STUDY_INFO_SCREEN,
  SUPERLIKE_SCREEN,
  UPLOAD_PHOTO_SCREEN,
  WELCOME_SCREEN,
} from "./routes";
import Welcome from "../screens/Welcome";
import Login from "../screens/Login";
import Register from "../screens/Register";
import Forgot from "../screens/Forgot";
import ResetPassword from "../screens/ResetPassword";
import UploadPhoto from "../screens/UploadPhoto";
import BasicInfo from "../screens/BasicInfo";
import FamilyInfo from "../screens/FamilyInfo";
import StudyInfo from "../screens/StudyInfo";
import ProfessionInfo from "../screens/ProfessionInfo";
import EducationInfo from "../screens/EducationInfo";
import EthincityInfo from "../screens/EthincityInfo";
import PetsInfo from "../screens/PetsInfo";
import PronounsInfo from "../screens/PronounsInfo";
import GenderInfo from "../screens/GenderInfo";
import InterestedGenderInfo from "../screens/InterestedGenderInfo";
import ReligionInfo from "../screens/ReligionInfo";
import HomeTownInfo from "../screens/HomeTownInfo";
import PoliticalInfo from "../screens/PoliticalInfo";
import LanguageInfo from "../screens/LanguageInfo";
import DatingIntensionInfo from "../screens/DatingIntensionInfo";
import RelationshipTypeInfo from "../screens/RelationshipTypeInfo";
import {
  AccountIcon,
  heartIcon,
  homeIcon,
  mapIcon,
  messageIcon,
} from "../helper/images";
import { colors } from "../theme/color";
import Home from "../screens/Home";
import { Keyboard, View, Animated } from "react-native";
import FastImage from "react-native-fast-image";
import ProfileInfo from "../screens/ProfileInfo";
import Explore from "../screens/Explore";
import Matches from "../screens/Matches";
import Account from "../screens/Account";
import Messages from "../screens/Messages";
import RegisterWithPhone from "../screens/RegisterWithPhone";
import MobileOTP from "../screens/MobileOTP";
import EditProfile from "../screens/EditProfile";
import AddImagePrompt from "../screens/AddImagePrompt";
import LifestyleInfo from "../screens/LifestyleInfo";
import HobbiesInfo from "../screens/HobbiesInfo";
import Chat from "../screens/Chat";
import BoostScreen from "../screens/BoostScreen";
import SuperlikeScreen from "../screens/SuperlikeScreen";
import PremiumScreen from "../screens/PremiumScreen";
import ExecutiveScreen from "../screens/ExecutiveScreen";
import ProfileVerificationScreen from "../screens/ProfileVerificationScreen";
import ForgotOTP from "../screens/ForgotOTP";
import LocationInfo from "../screens/LocationInfo";
import LookingToMeetInfo from "../screens/LookingToMeetInfo";
import Settings from "../screens/Settings";
import HelpCentre from "../screens/HelpCentre";
import PrivacyPolicies from "../screens/PrivacyPolicies";
import PaymentMethods from "../screens/PaymentMethods";

const Stack = createNativeStackNavigator();

// Pure bounce effect (no persistent pop/scale or shadow)
const PopIcon = ({ focused, children, navigation, routeName }) => {
  const scale = React.useRef(new Animated.Value(1)).current;

  const animate = () => {
    scale.setValue(1);
    Animated.sequence([
      Animated.timing(scale, { toValue: 1.18, duration: 110, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 0.95, friction: 3, tension: 200, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1.0, friction: 6, tension: 160, useNativeDriver: true }),
    ]).start();
  };

  // Run animation when focused changes
  useEffect(() => {
    if (focused) animate();
  }, [focused]);

  // Run again when user re-taps current tab
  useEffect(() => {
    const unsubscribe = navigation.addListener("tabPress", (e) => {
      if (focused && e.target?.includes(routeName)) {
        animate();
      }
    });
    return unsubscribe;
  }, [focused, navigation, routeName]);

  return <Animated.View style={{ transform: [{ scale }] }}>{children}</Animated.View>;
};

const Navigator = () => {
  return (
    <NavigationContainer
      ref={(navigatorRef) => {
        NavigationService.setTopLevelNavigator(navigatorRef);
      }}
    >
      <RootStackScreen />
    </NavigationContainer>
  );
};

export default Navigator;

const RootStackScreen = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      animation: 'fade_from_bottom',
    }}
  >
    <Stack.Screen
      name={WELCOME_SCREEN}
      component={Welcome}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={AUTHSTACK}
      component={AuthStack}
      options={{ headerShown: false }}
    />
    <Stack.Screen name={BOTTOM_NAVIGATION_STACK} component={BottomMainTab} />
    <Stack.Screen
      name={UPLOAD_PHOTO_SCREEN}
      component={UploadPhoto}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={BASIC_INFO_SCREEN}
      component={BasicInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={FAMILY_INFO_SCREEN}
      component={FamilyInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={STUDY_INFO_SCREEN}
      component={StudyInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={PROFESSION_INFO_SCREEN}
      component={ProfessionInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={EDUCATION_INFO_SCREEN}
      component={EducationInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={ETHINCITY_INFO_SCREEN}
      component={EthincityInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={PETS_INFO_SCREEN}
      component={PetsInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={PRONOUNS_INFO_SCREEN}
      component={PronounsInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={GENDER_INFO_SCREEN}
      component={GenderInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={INTERESTED_GENDER_INFO_SCREEN}
      component={InterestedGenderInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={RELIGION_INFO_SCREEN}
      component={ReligionInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={HOMETOWN_INFO_SCREEN}
      component={HomeTownInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={POLITICAL_INFO_SCREEN}
      component={PoliticalInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={LANGUAGE_INFO_SCREEN}
      component={LanguageInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={DATING_INTENSION_INFO_SCREEN}
      component={DatingIntensionInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={RELATIONSHIP_TYPE_INFO_SCREEN}
      component={RelationshipTypeInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={PROFILE_INFO_SCREEN}
      component={ProfileInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={EDIT_PROFILE_SCREEN}
      component={EditProfile}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={ADD_IMAGE_PROMPT_SCREEN}
      component={AddImagePrompt}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={LIFESTYLE_INFO_SCREEN}
      component={LifestyleInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={HOBBIES_INFO_SCREEN}
      component={HobbiesInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={LOCATION_INO_SCREEN}
      component={LocationInfo}
      options={{ headerShown: false }}
    />
    
    <Stack.Screen
      name={CHAT_SCREEN}
      component={Chat}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={BOOST_SCREEN}
      component={BoostScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={SUPERLIKE_SCREEN}
      component={SuperlikeScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={PREMIUM_SCREEN}
      component={PremiumScreen}
      options={{ headerShown: false }}
    />
     <Stack.Screen
      name={EXECUTIVE_SCREEN}
      component={ExecutiveScreen}
      options={{ headerShown: false }}
    />
     <Stack.Screen
      name={PROFILE_VERIFICATION_SCREEN}
      component={ProfileVerificationScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={LOOKING_TO_MEET_INFO_SCREEN}
      component={LookingToMeetInfo}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={SETTINGS_SCREEN}
      component={Settings}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={HELP_CENTRE_SCREEN}
      component={HelpCentre}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={PRIVACY_POLICIES_SCREEN}
      component={PrivacyPolicies}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={PAYMENT_METHODS_SCREEN}
      component={PaymentMethods}
      options={{ headerShown: false }}
    />
    
    
    
  </Stack.Navigator>
);

const AuthStack = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name={REGISTER_SCREEN} component={Register} />
      <Stack.Screen name={REGISTER_WITH_PHONE} component={RegisterWithPhone} />
      <Stack.Screen name={LOGIN_SCREEN} component={Login} />
      <Stack.Screen name={FORGOT_SCREEN} component={Forgot} />
      <Stack.Screen name={RESET_PASSWORD_SCREEN} component={ResetPassword} />
      <Stack.Screen name={MOBILE_OTP_SCREEN} component={MobileOTP} />
      <Stack.Screen name={FORGOT_OTP_SCREEN} component={ForgotOTP} />
    </Stack.Navigator>
  );
};

const getIcon = (routeName, focused) => {
  let icon;
  switch (routeName) {
    case "HOME_SCREEN":
      icon = homeIcon;
      break;
    case "MAP_SCREEN":
      icon = mapIcon;
      break;
    case "MATCH_SCREEN":
      icon = heartIcon;
      break;
    case "MESSAGE_SCREEN":
      icon = messageIcon;
      break;
    case "ACCOUNT_SCREEN":
      icon = AccountIcon;
      break;
    default:
      icon = homeIcon;
  }

  return !focused ? (
    <View style={{ alignItems: "center", width: 50 }}>
      <FastImage
        source={icon}
        tintColor={colors.white}
        style={{ width: 25, height: 25 }}
        resizeMode="contain"
      />
    </View>
  ) : (
    <View
      style={{
        alignItems: "center",
        width: 45,
        height: 45,
        backgroundColor: '#DB8ACD',
        justifyContent: "center",
        borderRadius: 50,
      }}
    >
      <FastImage
        source={icon}
        tintColor={colors.white}
        style={{ width: 25, height: 25 }}
        resizeMode="contain"
      />
    </View>
  );
};

/** 🔹 Main Bottom Tab Navigator */
const BottomMainTab = () => {
  const BottomTab = createBottomTabNavigator();
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () =>
      setKeyboardVisible(true)
    );
    const hideSub = Keyboard.addListener("keyboardDidHide", () =>
      setKeyboardVisible(false)
    );

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <BottomTab.Navigator
      backBehavior="initialRoute"
      screenOptions={({ route, navigation }) => ({
        headerShown: false,
        tabBarStyle: [
          {
            position: "absolute",
            backgroundColor: '#471749BF',
            height: 60,
            borderRadius: 30,
            // opacity: 0.75,
            alignSelf: "center",
            width: "90%",
            bottom: 20,
            left: 20,
          },
          isKeyboardVisible ? { display: "none" } : null,
        ],
        tabBarShowLabel: false,
        // 👇 Pass navigation + routeName to PopIcon
        tabBarIcon: ({ focused }) => (
          <PopIcon
            focused={focused}
            navigation={navigation}
            routeName={route.name}
          >
            {getIcon(route.name, focused)}
          </PopIcon>
        ),
      })}
    >
      <BottomTab.Screen name="HOME_SCREEN" component={Home} />
      <BottomTab.Screen name="MAP_SCREEN" component={Explore} />
      <BottomTab.Screen name="MATCH_SCREEN" component={Matches} />
      <BottomTab.Screen name="MESSAGE_SCREEN" component={Messages} />
      <BottomTab.Screen name="ACCOUNT_SCREEN" component={Account} />
    </BottomTab.Navigator>
  );
};
