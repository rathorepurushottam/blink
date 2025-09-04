import { StyleSheet, TouchableOpacity, View } from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText, {
  BLACK,
  FORTEEN,
  Poppins_BOLD,
  Poppins_REGULAR,
  Poppins_SEMI_BOLD,
  THIRTEEN,
  TWENTY,
  TWENTY_FIVE,
  WHITE,
} from "../common/AppText";
import KeyBoardAware from "../common/KeyBoardAware";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";
import {
  backIcons,
  bingeWatcherPic,
  coffeeDateIcon,
  dateNightPic,
  exploreFrndPic,
  freeNightPic,
  gamersPic,
  longTermPartnerPic,
  mapPic,
  musicLoversPic,
  relationshipIcon,
  seriousDaterPic,
  shortTermPic,
  sportyPic,
  thrillSeekerPic,
  travelPic,
} from "../helper/images";
import FastImage from "react-native-fast-image";
import { Input } from "../common/Input";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { getHomeFeeds } from "../actions/profieActions";

const Explore = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("Location");
  const [location, setLocation] = useState("Jaipur");
  const handleFilterFeeds = (category, hobbies, city) => {
    dispatch(getHomeFeeds(category, hobbies, city, " ", " ", " ", " "));
    NavigationService.navigate("HOME_SCREEN", {
      category: category,
      hobbies: hobbies,
      city: city,
    });
  };
  return (
    <AppSafeAreaView>
      <KeyBoardAware>
        <View style={{flexDirection: "row", alignItems: "center"}}>
          <TouchableOpacity
            style={{
              alignItems: "center",
              justifyContent: "center",
              margin: 20,
            }}
            onPress={() => NavigationService.goBack()}
          >
            <FastImage
              source={backIcons}
              resizeMode="contain"
              style={{
                width: 25,
                height: 25,
                transform: [{ rotateX: "180deg" }, { rotateY: "3rad" }],
              }}
              tintColor={colors.black}
            />
          </TouchableOpacity>
          <AppText type={TWENTY} weight={Poppins_REGULAR}>Explore</AppText>
        </View>

        <View style={{ marginHorizontal: 20 }}>
          {/* <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginVertical: 10,
            }}
          >
            <TouchableOpacity
              style={[
                styles.tabView,
                {
                  backgroundColor:
                    activeTab === "Location" ? "#0146AB" : "#FFFFFF",
                },
              ]}
              onPress={() => setActiveTab("Location")}
            >
              <AppText
                type={THIRTEEN}
                color={activeTab === "Location" ? WHITE : BLACK}
              >
                Location
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tabView,
                {
                  backgroundColor:
                    activeTab === "Places" ? "#0146AB" : "#FFFFFF",
                },
              ]}
              onPress={() => setActiveTab("Places")}
            >
              <AppText
                type={THIRTEEN}
                color={activeTab === "Places" ? WHITE : BLACK}
              >
                Places
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tabView,
                {
                  backgroundColor:
                    activeTab === "Events" ? "#0146AB" : "#FFFFFF",
                },
              ]}
              onPress={() => setActiveTab("Events")}
            >
              <AppText
                type={THIRTEEN}
                color={activeTab === "Events" ? WHITE : BLACK}
              >
                Events
              </AppText>
            </TouchableOpacity>
          </View> */}
          <Input
            placeholder={
              activeTab === "Location"
                ? "Jaipur"
                : activeTab === "Places"
                ? "Cafe coffee day"
                : activeTab === "Events"
                ? "Christmas"
                : ""
            }
            value={location}
            onChangeText={(val) => setLocation(val)}
          />
          {activeTab === "Location" ? (
            <FastImage
              source={mapPic}
              resizeMode="stretch"
              style={{ width: "100%", height: 250, marginVertical: 10 }}
            />
          ) : activeTab === "Places" ? (
            <View
              style={{
                backgroundColor: "#FFFFFF",
                marginVertical: 10,
                padding: 10,
                borderRadius: 15,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 20,
                  borderBottomWidth: 1,
                  borderBottomColor: "#D9D9D9",
                  paddingVertical: 10,
                }}
              >
                <View>
                  <AppText weight={Poppins_SEMI_BOLD}>Cafe coffee day</AppText>
                  <AppText style={{ color: "#666666" }}>
                    Vaishali Nagar, Jaipur
                  </AppText>
                </View>
                <View
                  style={{
                    backgroundColor: "#0146AB",
                    flexDirection: "row",
                    gap: 6,
                    padding: 6,
                    borderRadius: 20,
                  }}
                >
                  <FastImage
                    source={relationshipIcon}
                    resizeMode="contain"
                    style={{ width: 20, height: 20 }}
                    tintColor={colors.white}
                  />
                  <AppText weight={Poppins_BOLD} color={WHITE}>
                    120
                  </AppText>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 20,
                  borderBottomWidth: 1,
                  borderBottomColor: "#D9D9D9",
                  paddingVertical: 10,
                }}
              >
                <View>
                  <AppText weight={Poppins_SEMI_BOLD}>Cafe coffee day</AppText>
                  <AppText style={{ color: "#666666" }}>
                    Vaishali Nagar, Jaipur
                  </AppText>
                </View>
                <View
                  style={{
                    backgroundColor: "#0146AB",
                    flexDirection: "row",
                    gap: 6,
                    padding: 6,
                    borderRadius: 20,
                  }}
                >
                  <FastImage
                    source={relationshipIcon}
                    resizeMode="contain"
                    style={{ width: 20, height: 20 }}
                    tintColor={colors.white}
                  />
                  <AppText weight={Poppins_BOLD} color={WHITE}>
                    120
                  </AppText>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 20,
                  borderBottomWidth: 1,
                  borderBottomColor: "#D9D9D9",
                  paddingVertical: 10,
                }}
              >
                <View>
                  <AppText weight={Poppins_SEMI_BOLD}>Cafe coffee day</AppText>
                  <AppText style={{ color: "#666666" }}>
                    Vaishali Nagar, Jaipur
                  </AppText>
                </View>
                <View
                  style={{
                    backgroundColor: "#0146AB",
                    flexDirection: "row",
                    gap: 6,
                    padding: 6,
                    borderRadius: 20,
                  }}
                >
                  <FastImage
                    source={relationshipIcon}
                    resizeMode="contain"
                    style={{ width: 20, height: 20 }}
                    tintColor={colors.white}
                  />
                  <AppText weight={Poppins_BOLD} color={WHITE}>
                    120
                  </AppText>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 20,
                  borderBottomWidth: 1,
                  borderBottomColor: "#D9D9D9",
                  paddingVertical: 10,
                }}
              >
                <View>
                  <AppText weight={Poppins_SEMI_BOLD}>Cafe coffee day</AppText>
                  <AppText style={{ color: "#666666" }}>
                    Vaishali Nagar, Jaipur
                  </AppText>
                </View>
                <View
                  style={{
                    backgroundColor: "#0146AB",
                    flexDirection: "row",
                    gap: 6,
                    padding: 6,
                    borderRadius: 20,
                  }}
                >
                  <FastImage
                    source={relationshipIcon}
                    resizeMode="contain"
                    style={{ width: 20, height: 20 }}
                    tintColor={colors.white}
                  />
                  <AppText weight={Poppins_BOLD} color={WHITE}>
                    120
                  </AppText>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 20,
                  borderBottomWidth: 1,
                  borderBottomColor: "#D9D9D9",
                  paddingVertical: 10,
                }}
              >
                <View>
                  <AppText weight={Poppins_SEMI_BOLD}>Cafe coffee day</AppText>
                  <AppText style={{ color: "#666666" }}>
                    Vaishali Nagar, Jaipur
                  </AppText>
                </View>
                <View
                  style={{
                    backgroundColor: "#0146AB",
                    flexDirection: "row",
                    gap: 6,
                    padding: 6,
                    borderRadius: 20,
                  }}
                >
                  <FastImage
                    source={relationshipIcon}
                    resizeMode="contain"
                    style={{ width: 20, height: 20 }}
                    tintColor={colors.white}
                  />
                  <AppText weight={Poppins_BOLD} color={WHITE}>
                    120
                  </AppText>
                </View>
              </View>
            </View>
          ) : (
            <View
              style={{
                backgroundColor: "#FFFFFF",
                marginVertical: 10,
                padding: 10,
                borderRadius: 15,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 20,
                  borderBottomWidth: 1,
                  borderBottomColor: "#D9D9D9",
                  paddingVertical: 10,
                }}
              >
                <View>
                  <AppText weight={Poppins_SEMI_BOLD}>Club Moscow</AppText>
                  <AppText style={{ color: "#666666" }}>
                    Vaishali Nagar, Jaipur
                  </AppText>
                </View>
                <View
                  style={{
                    backgroundColor: "#0146AB",
                    flexDirection: "row",
                    gap: 6,
                    padding: 6,
                    borderRadius: 20,
                  }}
                >
                  <FastImage
                    source={relationshipIcon}
                    resizeMode="contain"
                    style={{ width: 20, height: 20 }}
                    tintColor={colors.white}
                  />
                  <AppText weight={Poppins_BOLD} color={WHITE}>
                    120
                  </AppText>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 20,
                  borderBottomWidth: 1,
                  borderBottomColor: "#D9D9D9",
                  paddingVertical: 10,
                }}
              >
                <View>
                  <AppText weight={Poppins_SEMI_BOLD}>Jokers The Club</AppText>
                  <AppText style={{ color: "#666666" }}>
                    Vaishali Nagar, Jaipur
                  </AppText>
                </View>
                <View
                  style={{
                    backgroundColor: "#0146AB",
                    flexDirection: "row",
                    gap: 6,
                    padding: 6,
                    borderRadius: 20,
                  }}
                >
                  <FastImage
                    source={relationshipIcon}
                    resizeMode="contain"
                    style={{ width: 20, height: 20 }}
                    tintColor={colors.white}
                  />
                  <AppText weight={Poppins_BOLD} color={WHITE}>
                    120
                  </AppText>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 20,
                  borderBottomWidth: 1,
                  borderBottomColor: "#D9D9D9",
                  paddingVertical: 10,
                }}
              >
                <View>
                  <AppText weight={Poppins_SEMI_BOLD}>
                    Elite Cafe Lounge & Bar
                  </AppText>
                  <AppText style={{ color: "#666666" }}>
                    Vaishali Nagar, Jaipur
                  </AppText>
                </View>
                <View
                  style={{
                    backgroundColor: "#0146AB",
                    flexDirection: "row",
                    gap: 6,
                    padding: 6,
                    borderRadius: 20,
                  }}
                >
                  <FastImage
                    source={relationshipIcon}
                    resizeMode="contain"
                    style={{ width: 20, height: 20 }}
                    tintColor={colors.white}
                  />
                  <AppText weight={Poppins_BOLD} color={WHITE}>
                    120
                  </AppText>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 20,
                  borderBottomWidth: 1,
                  borderBottomColor: "#D9D9D9",
                  paddingVertical: 10,
                }}
              >
                <View>
                  <AppText weight={Poppins_SEMI_BOLD}>
                    Ten 11 Lounge Disc & Bar
                  </AppText>
                  <AppText style={{ color: "#666666" }}>
                    Vaishali Nagar, Jaipur
                  </AppText>
                </View>
                <View
                  style={{
                    backgroundColor: "#0146AB",
                    flexDirection: "row",
                    gap: 6,
                    padding: 6,
                    borderRadius: 20,
                  }}
                >
                  <FastImage
                    source={relationshipIcon}
                    resizeMode="contain"
                    style={{ width: 20, height: 20 }}
                    tintColor={colors.white}
                  />
                  <AppText weight={Poppins_BOLD} color={WHITE}>
                    120
                  </AppText>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 20,
                  borderBottomWidth: 1,
                  borderBottomColor: "#D9D9D9",
                  paddingVertical: 10,
                }}
              >
                <View>
                  <AppText weight={Poppins_SEMI_BOLD}>
                    999 Restro Lounge
                  </AppText>
                  <AppText style={{ color: "#666666" }}>
                    Vaishali Nagar, Jaipur
                  </AppText>
                </View>
                <View
                  style={{
                    backgroundColor: "#0146AB",
                    flexDirection: "row",
                    gap: 6,
                    padding: 6,
                    borderRadius: 20,
                  }}
                >
                  <FastImage
                    source={relationshipIcon}
                    resizeMode="contain"
                    style={{ width: 20, height: 20 }}
                    tintColor={colors.white}
                  />
                  <AppText weight={Poppins_BOLD} color={WHITE}>
                    120
                  </AppText>
                </View>
              </View>
            </View>
          )}

          {/* <FastImage
            source={exploreFrndPic}
            resizeMode="contain"
            style={{ width: "100%", height: 196, marginVertical: 10 }}
          /> */}
          <View style={{ marginVertical: 10, alignItems: "center" }}>
            <AppText weight={Poppins_BOLD} type={FORTEEN}>
              Goal-driven dating
            </AppText>
            <AppText>Find people with similar relationship goals</AppText>
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                marginTop: 10,
                justifyContent: "center",
              }}
            >
              <TouchableOpacity
                style={{ width: "48%", height: 220 }}
                onPress={() =>
                  handleFilterFeeds("Long-term Relationship", "", "")
                }
              >
                <FastImage
                  source={longTermPartnerPic}
                  resizeMode="contain"
                  style={{ width: "100%", height: 220 }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={{ width: "48%", height: 220 }}
                onPress={() =>
                  handleFilterFeeds("Serious Relationship / Marriage", "", "")
                }
              >
                <FastImage
                  source={seriousDaterPic}
                  resizeMode="contain"
                  style={{ width: "100%", height: 220 }}
                />
              </TouchableOpacity>
            </View>
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                marginTop: 10,
                justifyContent: "center",
              }}
            >
              <TouchableOpacity
                style={{ width: "48%", height: 220 }}
                onPress={() => handleFilterFeeds("Open to Anything", "", "")}
              >
                <FastImage
                  source={freeNightPic}
                  resizeMode="contain"
                  style={{ width: "100%", height: 220 }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={{ width: "48%", height: 220 }}
                onPress={() => handleFilterFeeds("Casual Dating", "", "")}
              >
                <FastImage
                  source={shortTermPic}
                  resizeMode="contain"
                  style={{ width: "100%", height: 220 }}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View style={{ marginVertical: 10, alignItems: "center" }}>
            <AppText weight={Poppins_BOLD} type={FORTEEN}>
              Shared Interest and hobbies
            </AppText>
            <AppText>Find people with similar interests and hobbies</AppText>
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                marginTop: 10,
                justifyContent: "center",
              }}
            >
              <TouchableOpacity
                style={{ width: "48%", height: 220 }}
                onPress={() => handleFilterFeeds("", "travel", "")}
              >
                <FastImage
                  source={travelPic}
                  resizeMode="contain"
                  style={{ width: "100%", height: 220 }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={{ width: "48%", height: 220 }}
                onPress={() => handleFilterFeeds("", "binge watcher", "")}
              >
                <FastImage
                  source={bingeWatcherPic}
                  resizeMode="contain"
                  style={{ width: "100%", height: 220 }}
                />
              </TouchableOpacity>
            </View>

            <View
              style={{
                flexDirection: "row",
                gap: 10,
                marginTop: 10,
                justifyContent: "center",
              }}
            >
              <TouchableOpacity
                style={{ width: "48%", height: 220 }}
                onPress={() => handleFilterFeeds("", "coffe date", "")}
              >
                <FastImage
                  source={coffeeDateIcon}
                  resizeMode="contain"
                  style={{ width: "100%", height: 220 }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={{ width: "48%", height: 220 }}
                onPress={() => handleFilterFeeds("", "sports", "")}
              >
                <FastImage
                  source={sportyPic}
                  resizeMode="contain"
                  style={{ width: "100%", height: 220 }}
                />
              </TouchableOpacity>
            </View>
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                marginTop: 10,
                justifyContent: "center",
              }}
            >
              <TouchableOpacity
                style={{ width: "48%", height: 220 }}
                onPress={() => handleFilterFeeds("", "date night", "")}
              >
                <FastImage
                  source={dateNightPic}
                  resizeMode="contain"
                  style={{ width: "100%", height: 220 }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={{ width: "48%", height: 220 }}
                onPress={() => handleFilterFeeds("", "thrills", "")}
              >
                <FastImage
                  source={thrillSeekerPic}
                  resizeMode="contain"
                  style={{ width: "100%", height: 220 }}
                />
              </TouchableOpacity>
            </View>
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                marginTop: 10,
                justifyContent: "center",
              }}
            >
              <TouchableOpacity
                style={{ width: "48%", height: 220 }}
                onPress={() => handleFilterFeeds("", "music", "")}
              >
                <FastImage
                  source={musicLoversPic}
                  resizeMode="contain"
                  style={{ width: "100%", height: 220 }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={{ width: "48%", height: 220 }}
                onPress={() => handleFilterFeeds("", "gamer", "")}
              >
                <FastImage
                  source={gamersPic}
                  resizeMode="contain"
                  style={{ width: "100%", height: 220 }}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default Explore;

const styles = StyleSheet.create({
  tabView: {
    height: 40,
    width: "30%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
  },
});
