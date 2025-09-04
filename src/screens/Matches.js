import {
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import KeyBoardAware from "../common/KeyBoardAware";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";
import {
  backIcons,
  matchesPic1,
  matchesPic2,
  matchesPic3,
  matchesPic4,
  matchesPic5,
  matchesPic6,
} from "../helper/images";
import FastImage from "react-native-fast-image";
import AppText, {
  BLACK,
  BOLD,
  FORTEEN,
  Poppins_BOLD,
  Poppins_REGULAR,
  SIXTEEN,
  THIRTEEN,
  TWENTY,
  TWENTY_FIVE,
  WHITE,
} from "../common/AppText";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMatches } from "../actions/profieActions";
import { useIsFocused } from "@react-navigation/native";

const Data = [
  { id: 1, type: "All" },
  { id: 2, type: "Nearest" },
  { id: 3, type: "Newest" },
];


const calculateAge = (dob) => {
  // const dob = "1993-09-20T00:00:00.000Z";
  const birthDate = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age--;
  }

  return age;
};
const Matches = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const userMatches = useSelector((state) => state.profile.userMatches);
  const [activeTab, setActiveTab] = useState("All");

  console.log(userMatches, "userMatches");

  useEffect(() => {
    dispatch(getMatches(activeTab?.toLocaleLowerCase()));
  }, [activeTab]);

  useEffect(() => {
    if (isFocused) {
      dispatch(getMatches(activeTab?.toLocaleLowerCase()));
    }
  }, [isFocused]);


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
          <AppText type={TWENTY} weight={Poppins_REGULAR}> Matches</AppText>
        </View>
        <View style={{ marginHorizontal: 20 }}>
        

          <FlatList
            data={Data}
            renderItem={({ item }) => {
              return (
                <TouchableOpacity
                  style={[
                    styles.tabView,
                    {
                      backgroundColor:
                        activeTab === item?.type ? "#471749" : "#FFFFFF",
                    },
                  ]}
                  onPress={() => setActiveTab(item?.type)}
                >
                  <AppText
                    type={THIRTEEN}
                    color={activeTab === item?.type ? WHITE : BLACK}
                  >
                    {item?.type}
                  </AppText>
                </TouchableOpacity>
              );
            }}
            // style={{flex: 1, backgroundColor: "#FFFFFF"}}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
        </View>
        <View
          style={{
            flex: 1,
            // backgroundColor: "#FFFFFF",
            borderRadius: 15,
            paddingHorizontal: 10,
            marginTop: 20
          }}
        >
          <FlatList
            data={userMatches}
            keyExtractor={(item) => item.id}
            numColumns={2} // Show two items in a row
            columnWrapperStyle={{
              justifyContent: "space-between",
              marginTop: 10,
            }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={{ width: "48%",  borderRadius: 20, overflow: "hidden", backgroundColor: "red"}}
                onPress={() => NavigationService.navigate("MESSAGE_SCREEN")}
              >
                <ImageBackground
                  source={{ uri: item?.profile_photo }}
                  resizeMode="cover"
                  style={{
                    width: "100%",
                    height: 220,
                    justifyContent: "flex-end",
                  }}
                >
   
                  <AppText
                    color={WHITE}
                    style={{ position: "absolute", bottom: 40, marginLeft: 10 }}
                    weight={Poppins_BOLD}
                    type={SIXTEEN}
                  >
                    {item?.first_name}
                    
                  </AppText>
                  <AppText color={WHITE} type={SIXTEEN} weight={Poppins_BOLD} style={{ position: "absolute", bottom: 40, right: 70 }}>{calculateAge(item?.date_of_birth)}</AppText>
            
                 
                  <AppText
                    color={WHITE}
                    style={{ position: "absolute", bottom: 20, marginLeft: 10 }}
                  >
                    {item?.hometown}
                  </AppText>
                </ImageBackground>
              </TouchableOpacity>
            )}
            ListEmptyComponent={() => {
              return (
                <View
                  style={{ justifyContent: "center", alignItems: "center" }}
                >
                  <AppText
                    style={{ marginTop: 20, alignSelf: "center" }}
                    type={SIXTEEN}
                  >
                    No Matches yet!
                  </AppText>
                </View>
              );
            }}
          />
        </View>
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default Matches;

const styles = StyleSheet.create({
  tabView: {
    height: 37,
    width: 90,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    margin: 5,
  },
});
