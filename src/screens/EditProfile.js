// EditProfileScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import FastImage from "react-native-fast-image";
import {
  addIcon,
  addPromptIcon,
  backIcons,
  bookIcon,
  cameraIcon,
  closeIcon,
  editIcon,
  eyeIcon,
  gameIcon,
  musicIcon,
} from "../helper/images";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";
import AppSafeAreaView from "../common/AppSafeAreaView";
import KeyBoardAware from "../common/KeyBoardAware";
import { useDispatch, useSelector } from "react-redux";
import {
  ADD_IMAGE_PROMPT_SCREEN,
  BASIC_INFO_SCREEN,
  DATING_INTENSION_INFO_SCREEN,
  EDUCATION_INFO_SCREEN,
  FAMILY_INFO_SCREEN,
  GENDER_INFO_SCREEN,
  HOBBIES_INFO_SCREEN,
  HOMETOWN_INFO_SCREEN,
  INTERESTED_GENDER_INFO_SCREEN,
  LANGUAGE_INFO_SCREEN,
  LIFESTYLE_INFO_SCREEN,
  LOCATION_INO_SCREEN,
  LOOKING_TO_MEET_INFO_SCREEN,
  POLITICAL_INFO_SCREEN,
  PROFESSION_INFO_SCREEN,
  PRONOUNS_INFO_SCREEN,
  RELATIONSHIP_TYPE_INFO_SCREEN,
  RELIGION_INFO_SCREEN,
  STUDY_INFO_SCREEN,
} from "../navigation/routes";
import { BASE_URL, calculateAge } from "../helper/utility";
import { removeProfilePicture } from "../actions/profieActions";
import AppText, { Poppins_REGULAR, TWENTY } from "../common/AppText";

const { width } = Dimensions.get("window");

const shortenString = (str, maxLength = 10) => {
  if (!str) return "";
  return str.length > maxLength ? str.substring(0, maxLength) + "..." : str;
};

export default function EditProfile() {
  const dispatch = useDispatch();
  const userProfile = useSelector((state) => state.profile.userProfile);

  const handleRemoveProfilePicture = (id) => {
    var formData = new FormData();
    formData.append('operationType', 'delete');
    dispatch(removeProfilePicture(id, formData));
  };

  console.log(userProfile, "userProfile");



  const renderImageBox = (item, index) => {
    if (!item.path) {
      return (
        <TouchableOpacity style={styles.addImageBox}>
          <FastImage
            source={addPromptIcon}
            resizeMode="contain"
            style={{ width: 15, height: 15 }}
          />
        </TouchableOpacity>
      );
    }
    console.log("item", item);
    return (
      <View style={styles.imageBox}>
        <FastImage
          source={{ uri: item.path }}
          style={styles.image}
          resizeMode="cover"
        />
        <TouchableOpacity
          onPress={() => handleRemoveProfilePicture(item?._id)}
          style={{ position: "absolute", top: 10, right: 10 }}
        >
          <FastImage
            source={closeIcon}
            style={{
              width: 20,
              height: 20,
            }}
            resizeMode="contain"
            tintColor={colors.black}
          />
        </TouchableOpacity>
      </View>
    );
  };

  const renderAddBox = () => (
    <TouchableOpacity
      style={styles.addImageBox}
      onPress={() => NavigationService.navigate(ADD_IMAGE_PROMPT_SCREEN)}
    >
      <FastImage
        source={addIcon}
        resizeMode="contain"
        style={{ width: 25, height: 25 }}
      />
    </TouchableOpacity>
  );

  return (
    <AppSafeAreaView style={styles.container}>
      <KeyBoardAware contentContainerStyle={{ paddingBottom: 50 }}>
        {/* Header */}
        <View style={{flexDirection: "row", alignItems: "center", marginVertical: 20, gap: 10}}>
          <TouchableOpacity
            style={{
              alignItems: "center",
              justifyContent: "center",
              // margin: 10,
              // marginTop: 20
            }}
            onPress={() => NavigationService.goBack()}
          >
            <FastImage
              source={backIcons}
              resizeMode="contain"
              style={{
                width: 25,
                height: 25,
                // marginTop: 20,
                transform: [{ rotateX: "180deg" }, { rotateY: "3rad" }],
              }}
              tintColor={colors.black}
            />
          </TouchableOpacity>
          <AppText type={TWENTY} weight={Poppins_REGULAR}>Edit Profile</AppText>
        </View>
        <Text style={styles.subText}>
          Let’s start with the basics. This helps others know who you are at a
          glance.
        </Text>

        {/* Pictures */}
        <View style={{ marginTop: 20 }}>
          <Text style={styles.sectionTitle}>Pictures</Text>
          <View style={styles.imagesRow}>
            {userProfile?.user_images?.map((img, i) => renderImageBox(img, i))}
            {Array.from(
              { length: 6 - (userProfile?.user_images?.length || 0) },
              (_, i) => (
                <View key={`add-box-${i}`}>{renderAddBox()}</View>
              )
            )}
          </View>
        </View>

        {/* Written Prompt */}
        {/* <View style={styles.section}>
          <Text style={styles.sectionTitle}>Written Prompt</Text>
          <TouchableOpacity style={styles.promptBox}>
            <Text style={styles.promptTitle}>The way to win me over is...</Text>
            <Text style={styles.promptAnswer}>
              Bring me coffee in the morning and ask about my day. Simple but
              effective.
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.addPromptBox}>
            <Text style={styles.addPromptText}>Select a Prompt</Text>
          </TouchableOpacity>
        </View> */}

        {/* Identity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Identity</Text>
          {renderRow("Pronouns", userProfile?.pronouns, () =>
            NavigationService.navigate(PRONOUNS_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {renderRow("Gender", userProfile?.gender, () =>
            NavigationService.navigate(GENDER_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {/* {renderRow("Sexuality", userProfile?.sexuality)} */}
          {renderRow("Sexuality", userProfile?.sexualOrientation, () =>
            NavigationService.navigate(INTERESTED_GENDER_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {renderRow("I’m Interested in", userProfile?.lookingFor, () =>
            NavigationService.navigate(LOOKING_TO_MEET_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
        </View>

        {/* My Virtuse */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Virtuse</Text>
          {renderRow("Work", userProfile?.user_workplace, () =>
            NavigationService.navigate(PROFESSION_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {renderRow("Job Title", userProfile?.role_at_workplace, () =>
            NavigationService.navigate(PROFESSION_INFO_SCREEN, {
              isFrom: "editProfile",
            }))}
          {renderRow(
            "Collage or University",
            userProfile?.education_details,
            () =>
              NavigationService.navigate(STUDY_INFO_SCREEN, {
                isFrom: "editProfile",
              })
          )}
          {renderRow("Education Level", userProfile?.highest_education, () =>
            NavigationService.navigate(EDUCATION_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {renderRow("Religious Beliefs", userProfile?.religion, () =>
            NavigationService.navigate(RELIGION_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {renderRow("Hometown", userProfile?.hometown, () =>
            NavigationService.navigate(HOMETOWN_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {renderRow("Politics", userProfile?.political_affiliation, () =>
            NavigationService.navigate(POLITICAL_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {renderRow("Language Spoken", userProfile?.spoken_language[0], () =>
            NavigationService.navigate(LANGUAGE_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {renderRow("Dating Intentions", userProfile?.dating_intentions, () =>
            NavigationService.navigate(DATING_INTENSION_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {renderRow("Relationship type", userProfile?.ideal_relationship, () =>
            NavigationService.navigate(RELATIONSHIP_TYPE_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
        </View>

        {/* My Vitals */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Vitals</Text>
          {renderRow(
            "Name",
            `${userProfile?.first_name || ''} ${userProfile?.last_name || ''}`,
            () =>
              NavigationService.navigate(BASIC_INFO_SCREEN, {
                isFrom: "editProfile",
              })
          )}
          {renderRow("Age", calculateAge(userProfile?.date_of_birth) || 'Add', () =>
              NavigationService.navigate(BASIC_INFO_SCREEN, {
                isFrom: "editProfile",
              }))}
          {renderRow("Height", userProfile?.user_height, () =>
              NavigationService.navigate(BASIC_INFO_SCREEN, {
                isFrom: "editProfile",
              }))}
          {renderRow("Location", userProfile?.location?.city, () =>
            NavigationService.navigate(LOCATION_INO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {renderRow("Children", userProfile?.children_details, () =>
            NavigationService.navigate(FAMILY_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
        </View>

        {/* Lifestyle */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Lifestyle / Habits</Text>
          {renderRow("Drinking", userProfile?.drinking_alcohol, () =>
            NavigationService.navigate(LIFESTYLE_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {renderRow("Smoking", userProfile?.smoke_habits, () =>
            NavigationService.navigate(LIFESTYLE_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
          {renderRow("Weed", userProfile?.smoke_weed, () =>
            NavigationService.navigate(LIFESTYLE_INFO_SCREEN, {
              isFrom: "editProfile",
            })
          )}
        </View>

        {/* Interests */}
        <View style={styles.section}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginRight: 10,
              justifyContent: "space-between",
            }}
          >
            <Text style={styles.sectionTitle}>Interests and Hobbies</Text>
            <TouchableOpacity
              onPress={() =>
                NavigationService.navigate(HOBBIES_INFO_SCREEN, {
                  isFrom: "editProfile",
                })
              }
            >
              <FastImage
                source={editIcon}
                resizeMode="contain"
                style={{ width: 25, height: 25 }}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.tagsContainer}>
            {userProfile?.hobbies?.map((item, i) => (
              <View key={i} style={styles.tag}>
                {/* <FastImage
                  source={item.icon}
                  resizeMode="contain"
                  style={{ width: 20, height: 20 }}
                /> */}
                <Text style={styles.tagText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      </KeyBoardAware>
    </AppSafeAreaView>
  );
}

const renderRow = (label, value, onPress) => {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
        <Text style={[!value ? styles.rowAddValue : styles.rowValue]}>
          {!value ? "Add" : shortenString(value)}{" "}
        </Text>
        <FastImage
          source={backIcons}
          resizeMode="contain"
          style={{ width: 15, height: 15 }}
          tintColor={"#666666"}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#fff",
    paddingHorizontal: 15,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 25,
    // fontWeight: "600",
    marginVertical: 10,
    color: '#151515'
  },
  previewBtn: {
    color: "#666666",
    fontWeight: "500",
  },
  subText: {
    fontSize: 16,
   color: '#151515',
    marginBottom: 10,
  },
  section: {
    marginTop: 20,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: '#151515',
  },
  imagesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    // backgroundColor: "red"
  },
  imageBox: {
    width: (width - 60) / 3,
    height: (width - 60) / 3,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    // borderWidth: 1,
  },
  addImageBox: {
    width: (width - 60) / 3,
    height: (width - 60) / 3,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    // borderWidth: 1,
    // borderColor: "#ddd",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  promptBox: {
    backgroundColor: "#f9f9f9",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  promptTitle: {
    fontWeight: "600",
    marginBottom: 5,
  },
  promptAnswer: {
    color: "#555",
  },
  addPromptBox: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#f5f5f5",
  },
  addPromptText: {
    color: "#888",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    // borderBottomWidth: 1,
    // borderColor: "#eee",
  },
  rowLabel: {
    fontSize: 14,
    color: "#333",
    fontWeight: "600",
  },
  rowValue: {
    fontSize: 14,
    color: "#888",
  },
  rowAddValue: {
    fontSize: 14,
    color: "#000",
    fontWeight: "500",
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
  },
  tag: {
    // backgroundColor: "#f1f1f1",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#F1F1F1",
    flexDirection: "row",
    gap: 5,
  },
  tagText: {
    fontSize: 13,
    color: "#333",
    fontWeight: "500",
  },
});
