import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText from "../common/AppText";
import Swiper from "react-native-deck-swiper";
import {
  chatIcon,
  filterIcon,
  locationIcon,
  rewindIcon,
  superLikeIcon,
  verifiedIcon,
  likeIcon,
  closeIcon,
  rightSwipeIcon,
  defaultUserPic,
} from "../helper/images";
import {
  Dimensions,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import FastImage from "react-native-fast-image";
import NavigationService from "../navigation/NavigationService";
import { LOCATION_INO_SCREEN, PROFILE_INFO_SCREEN } from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";
import {
  getHomeFeeds,
  getPublicProfile,
  getUserProfile,
  giveLike,
  giveSuperLike,
} from "../actions/profieActions";
import { SpinnerSecond } from "../common/SnipperSecond";

import FeedFilter from "../common/FeedFilter";
import KeyBoardAware from "../common/KeyBoardAware";
import { useRoute } from "@react-navigation/native";
import { colors } from "../theme/color";
import MatchModal from "../common/MatchModal";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { useSocket } from "../socketContext";

const { width, height } = Dimensions.get("window");

const Home = () => {
  const route = useRoute();
  const { socket, isConnected, connect } = useSocket();
  const socketRef = useRef(null);
  const dispatch = useDispatch();
  const homeFeeds = useSelector((state) => state.profile.homeFeeds) || [];
  const userData = useSelector((state) => state.profile.userData);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  console.log(route?.params, "route?.params");
  let category = " ";
  let hobbies = " ";
  let city = " ";

  const swiperRef = useRef(null); // ✅ Swiper reference
  const [cardIndex, setCardIndex] = useState(0); // ✅ Track current index
  const [swiperKey, setSwiperKey] = useState('swiper-key'); // ✅ Force re-render
  const [noMoreProfiles, setNoMoreProfiles] = useState(false);
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [matchedUser, setMatchedUser] = useState("");

  console.log(userData, "userData");

  useEffect(() => {
    dispatch(getUserProfile());
    dispatch(getHomeFeeds(category, hobbies, city, " ", " ", " ", " "));
    // Attempt to connect socket on mount
    connect?.();
  }, []);

  useEffect(() => {
    if (!socket) {
      // ensure connection when socket missing
      connect?.();
      return;
    }

    socket.emit("checkUnseenMatches");

    const handleMatch = (match) => {
      console.log(match, "match");
      setMatchedUser(match);
      setShowMatchModal(true);
    };

    socket.on("matchFound", handleMatch);

    return () => {
      socket.off("matchFound", handleMatch);
    };
  }, [socket]);

  // Reset end state when new feeds arrive
  useEffect(() => {
    setNoMoreProfiles(false);
    updateCardIndex(0);
  }, [homeFeeds]);

  // Debug cardIndex changes
  useEffect(() => {
    console.log('cardIndex changed to:', cardIndex, 'homeFeeds length:', homeFeeds.length);
  }, [cardIndex, homeFeeds.length]);

 

  const openFilterSheet = () => {
    setIsFilterModalVisible(true);
  };

  const closeFilterSheet = () => {
    setIsFilterModalVisible(false);
  };

  const updateCardIndex = (newIndex) => {
    if (newIndex >= homeFeeds.length) {
      setNoMoreProfiles(true);
      return;
    }
    console.log('updateCardIndex - setting index to:', newIndex);
    setCardIndex(newIndex);
    setSwiperKey(`swiper-key-${newIndex}`);
  };

  const handleSwipeRight = (index) => {
    console.log('handleSwipeRight - current index:', index, 'new index:', index + 1);
    dispatch(giveLike(homeFeeds[index]?._id));
    updateCardIndex(index + 1);
  };

  const handleGiveSuperLike = (id, index) => {
    console.log('handleGiveSuperLike - current index:', index, 'new index:', index + 1);
    dispatch(giveSuperLike(id));
    updateCardIndex(index + 1);
  };

  const handleSwipeLeft = (index) => {
    console.log('handleSwipeLeft - current index:', index, 'new index:', index + 1);
    updateCardIndex(index + 1);
  };

  const handlePublicProfile = (id) => {
    dispatch(getPublicProfile(id));
  };

  const renderCard = (card, cardIndex) => {
   console.log(card?.profile_photo, "profile_photo");
    if (!card) return null;
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => handlePublicProfile(card?._id)}
        activeOpacity={1}
      >
        <FastImage source={ card?.profile_photo ? { uri: card?.profile_photo } : defaultUserPic} style={styles.image} />
        <View style={styles.bottomInfo}>
          <View style={styles.iconRow}>
            <TouchableOpacity
              style={styles.chatIcon}
              onPress={() => handleSwipeLeft(cardIndex)}
            >
              <FastImage
                source={closeIcon}
                resizeMode="contain"
                style={{ width: 40, height: 40 }}
                tintColor={colors.white}
              />
            </TouchableOpacity>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 20 }}
            >
              <TouchableOpacity
                style={styles.favoriteIcon}
                onPress={() => handleGiveSuperLike(card?._id, cardIndex)}
              >
                <FastImage
                  source={superLikeIcon}
                  resizeMode="contain"
                  style={{ width: 40, height: 40 }}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleSwipeRight(cardIndex)}>
                <FastImage
                  source={likeIcon}
                  resizeMode="contain"
                  style={{ width: 40, height: 40 }}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <AppSafeAreaView>
      <KeyBoardAware>
        <View style={styles.header}>
          {homeFeeds && homeFeeds.length > 0 && !noMoreProfiles && (
            <View>
              <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 4 }}>
                <Text style={styles.status}>New Here</Text>
                {/* <View style={[styles.connectionIndicator, { backgroundColor: isConnected ? '#4CAF50' : '#F44336' }]} /> */}
                {/* <Text style={[styles.connectionText, { color: isConnected ? '#4CAF50' : '#F44336' }]}>
                  {isConnected ? 'Connected' : 'Disconnected'}
                </Text> */}
                {/* {!isConnected && (
                  <TouchableOpacity
                    style={styles.retryButton}
                    onPress={() => {
                      console.log('🔄 Manual retry button pressed');
                      // Force socket reconnection
                      if (socket) {
                        socket.connect();
                      }
                    }}
                  >
                    <Text style={styles.retryButtonText}>Retry</Text>
                  </TouchableOpacity>
                )} */}
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={styles.name}>
                  {homeFeeds[cardIndex]?.first_name || ''},
                </Text>
                <Text style={styles.name}>{homeFeeds[cardIndex]?.age || ''}</Text>
              </View>
            </View>
          )}

          {/* <Text style={styles.likesText}>Out of Likes for now</Text> */}
          <TouchableOpacity
            onPress={openFilterSheet}
            style={{ padding: 10 }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            activeOpacity={0.7}
          >
            <FastImage
              source={filterIcon}
              resizeMode="contain"
              style={{ width: 25, height: 25 }}
            />
          </TouchableOpacity>
        </View>

        {homeFeeds && homeFeeds.length > 0 && !noMoreProfiles ? (
          <Swiper
            key={swiperKey}
            ref={swiperRef}
            cards={homeFeeds}
            renderCard={renderCard}
            onSwipedRight={(i) => {
              handleSwipeRight(i);
            }}
            onSwipedLeft={(i) => {
              handleSwipeLeft(i);
            }}
            onSwipedAll={() => setNoMoreProfiles(true)}
            animateCardOpacity
            cardIndex={cardIndex}
            stackSize={1}
            showSecondCard={true}
            backgroundColor="transparent"
            containerStyle={{ flex: 1 }}
            disableTopSwipe={false}
            onSwipedTop={(i) => handlePublicProfile(homeFeeds[i]?._id)}
            disableBottomSwipe={true}
            disableLeftSwipe={false}
            disableRightSwipe={false}
            pointerEvents="box-none"
            overlayLabels={{
              left: {
                element: (
                  <View style={styles.overlayLeft}>
                    <FastImage
                      source={closeIcon}
                      resizeMode="contain"
                      style={{ width: 80, height: 80 }}
                      tintColor={colors.lightRed}
                    />
                  </View>
                ),
                style: {
                  wrapper: {
                    alignItems: "center",
                    justifyContent: "center",
                    // marginTop: 100,
                    // marginLeft: -100,
                  },
                },
              },
              right: {
                element: (
                  <View style={styles.overlayRight}>
                    <FastImage
                      source={likeIcon}
                      resizeMode="contain"
                      style={{ width: 80, height: 80 }}
                      // tintColor={colors.green}
                    />
                  </View>
                ),
                style: {
                  wrapper: {
                    alignItems: "center",
                    justifyContent: "center",
                    // marginTop: 100,
                    // marginLeft: 100,
                  },
                },
              },
            }}
          />
        ) : (
          <View
            style={{ justifyContent: "center", alignItems: "center", flex: 1 }}
          >
            <Text style={{ color: colors.black, marginBottom: 8 }}>
              No more profiles
            </Text>
            <TouchableOpacity
              style={{
                paddingHorizontal: 16,
                paddingVertical: 10,
                backgroundColor: "#471749",
                borderRadius: 10,
              }}
              onPress={() => {
                setNoMoreProfiles(false);
                updateCardIndex(0);
                dispatch(
                  getHomeFeeds(category, hobbies, city, " ", " ", " ", " ")
                );
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "600" }}>Refresh</Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyBoardAware>
      <SpinnerSecond />

      <Modal
        visible={isFilterModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeFilterSheet}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <FeedFilter close={closeFilterSheet} />
          </View>
        </View>
      </Modal>
      <MatchModal
        visible={showMatchModal}
        onClose={() => setShowMatchModal(false)}
        matchedUser={matchedUser}
        onSendMessage={() => {}}
      />
    </AppSafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f6f6",
  },
  card: {
    width: width * 0.9,
    height: height * 0.7,
    // backgroundColor: "white",
    borderRadius: 20,
    alignSelf: "center",
    overflow: "hidden",
    marginTop: 50,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  bottomInfo: {
    position: "absolute",
    bottom: 70,
    left: 15,
    right: 15,
  },
  status: {
    color: "#000",
    fontSize: 14,
    marginBottom: 4,
    fontWeight: "600",
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  name: {
    color: "#000",
    fontSize: 26,
    fontWeight: "bold",
  },
  iconRow: {
    position: "absolute",
    bottom: -70,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 20,
    paddingHorizontal: 20,
    zIndex: 1000,
    elevation: 1000,
  },
  likesText: {
    fontSize: 12,
    color: "#fff",
    backgroundColor: "#0146AB",
    padding: 5,
    paddingHorizontal: 10,
    borderRadius: 15,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    // backgroundColor: "#D8D8D8",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    height: 650,
    paddingTop: 20,
  },
  overlayLeft: {
    // borderWidth: 4,
    // borderColor: "#FF4E4E",
    borderRadius: 12,
    padding: 8,
    // backgroundColor: "rgba(255, 78, 78, 0.1)",
  },
  overlayRight: {
    // borderWidth: 4,
    // borderColor: "#2DD36F",
    borderRadius: 12,
    padding: 8,
    // backgroundColor: "rgba(45, 211, 111, 0.1)",
  },
  connectionIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 8,
  },
  connectionText: {
    fontSize: 10,
    marginLeft: 4,
    fontWeight: '600',
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: 8,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
});
