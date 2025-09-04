import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import FastImage from "react-native-fast-image";
import {
  backIcons,
  paymentIcon,
  addIcon,
  editIcon,
  appleIcon,
  googleIcon,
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

function PaymentMethods() {
  const [selectedMethod, setSelectedMethod] = useState(null);

  // Mock payment methods data
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      type: "card",
      cardType: "Visa",
      lastFour: "1234",
      expiryDate: "12/25",
      isDefault: true,
      cardholderName: "John Doe"
    },
    {
      id: 2,
      type: "card",
      cardType: "Mastercard",
      lastFour: "5678",
      expiryDate: "08/26",
      isDefault: false,
      cardholderName: "John Doe"
    }
  ]);

  const paymentOptions = [
    {
      title: "Apple Pay",
      subtitle: "Pay with Touch ID or Face ID",
      icon: appleIcon,
      onPress: () => handleAddPaymentMethod("apple"),
      available: true
    },
    {
      title: "Google Pay",
      subtitle: "Quick and secure payments",
      icon: googleIcon,
      onPress: () => handleAddPaymentMethod("google"),
      available: true
    },
    {
      title: "PayPal",
      subtitle: "Pay with your PayPal account",
      icon: paymentIcon,
      onPress: () => handleAddPaymentMethod("paypal"),
      available: true
    }
  ];

  const handleAddPaymentMethod = (type) => {
    // In a real app, this would open the appropriate payment setup flow
    Alert.alert(
      "Add Payment Method",
      `Setup ${type} payment method`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Setup", onPress: () => console.log(`Setting up ${type}`) }
      ]
    );
  };

  const handleAddCard = () => {
    // In a real app, this would open a card input form
    Alert.alert(
      "Add Card",
      "Add a new credit or debit card",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Add Card", onPress: () => console.log("Adding new card") }
      ]
    );
  };

  const handleEditCard = (card) => {
    // In a real app, this would open edit card form
    Alert.alert(
      "Edit Card",
      `Edit ${card.cardType} ending in ${card.lastFour}`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Edit", onPress: () => console.log("Editing card", card.id) }
      ]
    );
  };

  const handleDeleteCard = (cardId) => {
    Alert.alert(
      "Delete Card",
      "Are you sure you want to remove this payment method?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive",
          onPress: () => {
            setPaymentMethods(prev => prev.filter(card => card.id !== cardId));
          }
        }
      ]
    );
  };

  const handleSetDefault = (cardId) => {
    setPaymentMethods(prev => 
      prev.map(card => ({
        ...card,
        isDefault: card.id === cardId
      }))
    );
  };

  const getCardIcon = (cardType) => {
    // In a real app, you'd have specific card brand icons
    return paymentIcon;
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
            Payment Methods
          </AppText>
          <View style={{ width: 50 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Current Payment Methods */}
          {paymentMethods.length > 0 && (
            <View style={styles.sectionContainer}>
              <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD} style={styles.sectionTitle}>
                Your Cards
              </AppText>
              <View style={styles.cardsContainer}>
                {paymentMethods.map((card, index) => (
                  <View key={card.id} style={styles.cardItem}>
                    <View style={styles.cardLeft}>
                      <View style={styles.cardIconContainer}>
                        <FastImage
                          source={getCardIcon(card.cardType)}
                          resizeMode="contain"
                          style={styles.cardIcon}
                          tintColor={colors.black}
                        />
                      </View>
                      <View style={styles.cardDetails}>
                        <View style={styles.cardTitleRow}>
                          <AppText weight={Poppins_MEDIUM} style={styles.cardTitle}>
                            {card.cardType} •••• {card.lastFour}
                          </AppText>
                          {card.isDefault && (
                            <View style={styles.defaultBadge}>
                              <AppText type={TWELVE} style={styles.defaultText}>
                                Default
                              </AppText>
                            </View>
                          )}
                        </View>
                        <AppText type={TWELVE} style={styles.cardSubtitle}>
                          {card.cardholderName} • Expires {card.expiryDate}
                        </AppText>
                      </View>
                    </View>
                    <View style={styles.cardActions}>
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => handleEditCard(card)}
                      >
                        {/* <FastImage
                          source={editIcon}
                          resizeMode="contain"
                          style={styles.actionIcon}
                          tintColor={colors.black}
                        /> */}
                      </TouchableOpacity>
                    </View>
                    
                    {/* Card Options */}
                    <View style={styles.cardOptionsContainer}>
                      {!card.isDefault && (
                        <TouchableOpacity
                          style={styles.cardOption}
                          onPress={() => handleSetDefault(card.id)}
                        >
                          <AppText type={TWELVE} style={styles.cardOptionText}>
                            Set as Default
                          </AppText>
                        </TouchableOpacity>
                      )}
                      <TouchableOpacity
                        style={styles.cardOption}
                        onPress={() => handleDeleteCard(card.id)}
                      >
                        <AppText type={TWELVE} style={[styles.cardOptionText, styles.deleteText]}>
                          Remove
                        </AppText>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Add New Card */}
          <View style={styles.sectionContainer}>
            <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD} style={styles.sectionTitle}>
              Add Payment Method
            </AppText>
            <View style={styles.addMethodContainer}>
              <TouchableOpacity
                style={styles.addCardButton}
                onPress={handleAddCard}
              >
                <View style={styles.addCardLeft}>
                  <View style={styles.addIconContainer}>
                    <FastImage
                      source={addIcon}
                      resizeMode="contain"
                      style={styles.addIcon}
                      tintColor={colors.black}
                    />
                  </View>
                  <View>
                    <AppText weight={Poppins_MEDIUM} style={styles.addCardTitle}>
                      Add Credit or Debit Card
                    </AppText>
                    <AppText type={TWELVE} style={styles.addCardSubtitle}>
                      Visa, Mastercard, American Express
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
            </View>
          </View>

          {/* Digital Payment Options */}
          <View style={styles.sectionContainer}>
            <AppText type={FORTEEN} weight={Poppins_SEMI_BOLD} style={styles.sectionTitle}>
              Digital Wallets
            </AppText>
            <View style={styles.digitalWalletsContainer}>
              {paymentOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.digitalWalletOption}
                  onPress={option.onPress}
                >
                  <View style={styles.walletLeft}>
                    <View style={styles.walletIconContainer}>
                      <FastImage
                        source={option.icon}
                        resizeMode="contain"
                        style={styles.walletIcon}
                        tintColor={option.title === "Apple Pay" || option.title === "Google Pay" ? null : colors.black}
                      />
                    </View>
                    <View>
                      <AppText weight={Poppins_MEDIUM} style={styles.walletTitle}>
                        {option.title}
                      </AppText>
                      <AppText type={TWELVE} style={styles.walletSubtitle}>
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

          {/* Payment Info */}
          <View style={styles.paymentInfoContainer}>
            <AppText type={TWELVE} style={styles.paymentInfoText}>
              Your payment information is encrypted and secure. We never store your card details on our servers.
            </AppText>
            <AppText type={TWELVE} style={styles.paymentInfoText}>
              For premium subscriptions, you'll be charged automatically unless you cancel before the next billing cycle.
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
  sectionContainer: {
    marginBottom: 25,
  },
  sectionTitle: {
    paddingHorizontal: 16,
    marginBottom: 10,
    color: colors.black,
  },
  cardsContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 15,
  },
  cardItem: {
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5E5E5",
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  cardIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: "#F1F1F1",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  cardIcon: {
    width: 24,
    height: 24,
  },
  cardDetails: {
    flex: 1,
  },
  cardTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  cardTitle: {
    fontSize: 14,
    color: colors.black,
    fontFamily: poppinsMedium,
    flex: 1,
  },
  defaultBadge: {
    backgroundColor: "#0146AB",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  defaultText: {
    color: colors.white,
    fontSize: 10,
    fontFamily: poppinsSemiBold,
  },
  cardSubtitle: {
    color: colors.lightGrey,
    fontFamily: poppinsMedium,
  },
  cardActions: {
    position: "absolute",
    right: 16,
    top: 15,
  },
  actionButton: {
    padding: 5,
  },
  actionIcon: {
    width: 18,
    height: 18,
  },
  cardOptionsContainer: {
    flexDirection: "row",
    marginTop: 10,
    gap: 15,
  },
  cardOption: {
    paddingVertical: 5,
  },
  cardOptionText: {
    color: "#0146AB",
    fontFamily: poppinsMedium,
  },
  deleteText: {
    color: "#FF4F4F",
  },
  addMethodContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 15,
  },
  addCardButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 16,
  },
  addCardLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  addIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: "#F1F1F1",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  addIcon: {
    width: 20,
    height: 20,
  },
  addCardTitle: {
    fontSize: 14,
    color: colors.black,
    fontFamily: poppinsMedium,
  },
  addCardSubtitle: {
    color: colors.lightGrey,
    fontFamily: poppinsMedium,
    marginTop: 2,
  },
  arrowIcon: {
    width: 15,
    height: 15,
  },
  digitalWalletsContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 15,
  },
  digitalWalletOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5E5E5",
  },
  walletLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  walletIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: "#F1F1F1",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  walletIcon: {
    width: 24,
    height: 24,
  },
  walletTitle: {
    fontSize: 14,
    color: colors.black,
    fontFamily: poppinsMedium,
  },
  walletSubtitle: {
    color: colors.lightGrey,
    fontFamily: poppinsMedium,
    marginTop: 2,
  },
  paymentInfoContainer: {
    marginHorizontal: 16,
    marginVertical: 20,
  },
  paymentInfoText: {
    color: colors.lightGrey,
    fontFamily: poppinsMedium,
    textAlign: "center",
    lineHeight: 18,
    marginBottom: 8,
  },
});

export default PaymentMethods;
