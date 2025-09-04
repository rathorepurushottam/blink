import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  TextInput,
  FlatList,
  Dimensions,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  AppText,
  BLACK,
  FIFTEEN,
  FORTEEN,
  GRY,
  POPPINS_SEMI_BOLD,
  TWELVE,
} from "./AppText";
import { useCallback, useEffect, useState } from "react";
import Slider from "@react-native-community/slider";
import FastImage from "react-native-fast-image";
import { closeIcon, locationIcon } from "../helper/images";
import KeyBoardAware from "./KeyBoardAware";
import { BASE_URL } from "../helper/utility";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import { getHomeFeeds, getLocation } from "../actions/profieActions";

// Utility: debounce function (to reduce API calls)
const debounce = (func, delay) => {
  let timeout;
  return (...args) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => {
      func(...args);
    }, delay);
  };
};

const FeedFilter = ({ onApply, close }) => {
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.auth.isLoading);
  const [location, setLocation] = useState("");
  const [gender, setGender] = useState("");
  const [ageRange, setAgeRange] = useState([0, 0]);
  const [distance, setDistance] = useState(0);
  const [results, setResults] = useState([]);

  const fetchSuggestions = async (text) => {
    dispatch(getLocation(text, setResults));
  };

  const debouncedFetch = useCallback(debounce(fetchSuggestions, 300), []);

  useEffect(() => {
    if (location.length > 0 && location !== "Jaipur") {
      debouncedFetch(location);
    } else {
      setResults([]);
    }
  }, [location]);

  const handleReset = () => {
    setLocation("");
    setGender("");
    setAgeRange([0, 0]);
    setDistance(0);
    dispatch(getHomeFeeds(' ', ' ', ' ', ' ', ' ', ' ', ' '));
    close();
  };

  const handleAddFilter = () => {
    dispatch(getHomeFeeds(' ', ' ', location, ageRange[0] === 0 && ' ', ageRange[1] === 0 && ' ', gender,distance === 0 && ' '));
    close();
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>Filters</Text>
        <TouchableOpacity style={styles.closeButton} onPress={close}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>

      <KeyBoardAware>
        {/* Location */}
        <Text style={styles.label}>Location</Text>
        <View style={styles.locationBox}>
          <TextInput
            value={location}
            onChangeText={setLocation}
            style={styles.input}
            placeholder="Enter location"
          />
          <FastImage
            source={locationIcon}
            resizeMode="contain"
            style={styles.locationIcon}
          />
        </View>

        {location.length > 0 && location !== "Jaipur" && (
          <View style={styles.dropdown}>
            {isLoading ? (
              <Text style={styles.message}>Searching...</Text>
            ) : results.length > 0 ? (
              <FlatList
                data={results}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.item}
                    onPress={() => {
                      setLocation(item.city);
                      setResults([]);
                    }}
                  >
                    <Text style={{ color: "#000" }}>{item.city}</Text>
                  </TouchableOpacity>
                )}
              />
            ) : (
              <Text style={styles.message}>No results found</Text>
            )}
          </View>
        )}

        {/* Gender */}
        <Text style={styles.label}>Gender</Text>
        <View style={styles.genderRow}>
          {["Female", "Male", "Others"].map((g) => (
            <TouchableOpacity
              key={g}
              style={[
                styles.genderButton,
                gender === g?.toLocaleLowerCase() && styles.genderButtonActive,
              ]}
              onPress={() => setGender(g?.toLocaleLowerCase())}
            >
              <Text
                style={[
                  styles.genderText,
                  gender === g?.toLocaleLowerCase() && styles.genderTextActive,
                ]}
              >
                {g}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Age */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text style={styles.label}>Age</Text>
          <Text style={[styles.label]}>
            {ageRange[0]}-{ageRange[1]}
          </Text>
        </View>

        <View style={styles.sliderContainer}>
          <MultiSlider
            values={ageRange}
            min={20}
            max={60}
            step={1}
            onValuesChange={(values) => setAgeRange(values)}
            selectedStyle={{ backgroundColor: "#471749" }}
            unselectedStyle={{ backgroundColor: "#471749" }}
            markerStyle={styles.thumb}
            sliderLength={Math.round(Dimensions.get("window").width - 76)}
            containerStyle={{ paddingHorizontal: 18 }}
            trackStyle={{ backgroundColor: "#471749", height: 3 }}
          />
        </View>

        {/* Distance */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text style={styles.label}>Distance</Text>

          <Text style={styles.label}>{distance}km</Text>
        </View>

        <View style={styles.sliderContainer}>
          <Slider
            style={[
              styles.slider,
              {
                transform: [{ scaleX: 1.8 }, { scaleY: 1.8 }], // smaller scale
                marginHorizontal:70, // 👈 give breathing room
              },
            ]}
            minimumValue={1}
            maximumValue={100}
            step={1}
            value={distance}
            onValueChange={setDistance}
            minimumTrackTintColor="#471749"
            maximumTrackTintColor="#471749"
            thumbTintColor="#471749"
          />
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.applyButton}
            onPress={() => {
              // onApply({ location, gender, ageRange, distance });
              handleAddFilter()
            }}
          >
            <Text style={styles.applyText}>Apply Filter</Text>
          </TouchableOpacity>
        </View>
      </KeyBoardAware>
    </View>
  );
};

export default FeedFilter;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  closeButton: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  closeText: {
    fontSize: 18,
    color: "#151515",
    fontWeight: "500",
  },
  heading: {
    fontSize: 24,
    fontWeight: "600",
    color: "#151515",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 10,
    color: "#151515",
  },
  locationBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#151515",
  },
  locationIcon: {
    width: 16,
    height: 16,
  },
  genderRow: {
    flexDirection: "row",
    gap: 12,
  },
  genderButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 20,
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  genderButtonActive: {
    backgroundColor: "#DB8ACD",
    borderColor: "#D970C7",
  },
  genderText: {
    fontSize: 14,
    color: "#151515",
    fontWeight: "500",
  },
  genderTextActive: {
    color: "#fff",
  },
  sliderContainer: {
    // position: "relative",
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  slider: {
    width: "60%",
    height: 30,
    // paddingHorizontal: 20,
  },
  thumb: {
    backgroundColor: "#471749",
    width: 20,
    height: 20,
  },
  rangeText: {
    // position: "absolute",
    // right: 0,
    // top: 8,
    fontSize: 14,
    color: "#151515",
    fontWeight: "500",
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 30,
    gap: 12,
  },
  resetButton: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },
  resetText: {
    color: "#151515",
    fontSize: 16,
    fontWeight: "500",
  },
  applyButton: {
    flex: 1,
    backgroundColor: "#471749",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },
  applyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  dropdown: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    backgroundColor: "#fff",
    maxHeight: 200,
    paddingVertical: 4,
  },
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  message: {
    padding: 12,
    textAlign: "center",
    color: "#888",
  },
});
