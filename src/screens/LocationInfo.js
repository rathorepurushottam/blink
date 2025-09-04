import {
  Alert,
  PermissionsAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText, {
  BLACKOPACITY,
  Poppins_LIGHT,
  Poppins_REGULAR,
  SEMI_BOLD,
  THIRTEEN,
  TWENTY_FIVE,
  TWENTY_FOUR,
  WHITE,
} from "../common/AppText";
import ProgressBar from "../common/ProgressBar";
import { Input } from "../common/Input";
import FastImage from "react-native-fast-image";
import { backIcons } from "../helper/images";
import MapView, { Marker, UrlTile } from "react-native-maps";
import NavigationService from "../navigation/NavigationService";
import { colors } from "../theme/color";
import {
  POLITICAL_INFO_SCREEN,
  PROFESSION_INFO_SCREEN,
} from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import Geolocation from "@react-native-community/geolocation";
import { useEffect, useRef, useState } from "react";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";
import {
  toastAlert,
  requestLocationPermission,
  getLocationFast,
} from "../helper/utility";

const LocationInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const dispatch = useDispatch();
  const isActiveRef = useRef(true);
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);
  const [location, setLocation] = useState("");
  const [region, setRegion] = useState({
    latitude: 28.6139,
    longitude: 77.209,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });
  const [marker, setMarker] = useState({
    latitude: 28.6139,
    longitude: 77.209,
  });


  useEffect(() => {
    // Fetch location when page opens
    getLocationFast((pos, isQuick) => {
      const { latitude, longitude } = pos.coords;
      console.log(latitude, longitude, "latitude, longitude");
      setRegion((r) => ({ ...r, latitude, longitude }));
      setMarker({ latitude, longitude });
      setLocation((r) => ({ ...r, latitude, longitude }));
      console.log(isQuick ? "Quick estimate" : "Accurate fix");
    }, isActiveRef);

    // Cleanup → stop updates if user leaves
    return () => {
      isActiveRef.current = false;
      Geolocation.clearWatch(); // ensures no GPS listeners stay active
    };
  }, []);
  // Prefill from localProfile or userProfile
  useEffect(() => {
    if (localProfile?.location) {
      setLocation(localProfile.location?.city);
      const parts = String(localProfile.location).split(",");
      const lat = parseFloat(parts[0]);
      const lng = parseFloat(parts[1]);
      if (!isNaN(lat) && !isNaN(lng)) {
        setRegion((r) => ({ ...r, latitude: lat, longitude: lng }));
        setMarker({ latitude: lat, longitude: lng });
      }
    } else if (userProfile?.location) {
      setLocation(userProfile.location?.city);
      const parts = String(userProfile.location).split(",");
      const lat = parseFloat(parts[0]);
      const lng = parseFloat(parts[1]);
      if (!isNaN(lat) && !isNaN(lng)) {
        setRegion((r) => ({ ...r, latitude: lat, longitude: lng }));
        setMarker({ latitude: lat, longitude: lng });
      }
    }
  }, [localProfile, userProfile]);

  const handleSubmit = () => {
    if (!location) {
      toastAlert.showToastError("Please Enter Location!");
      return;
    }
    if (isFrom === "editProfile") {
      let locations = {
        type: "Point",
        coordinates: [marker.latitude, marker.longitude],
        address: "",
        city: location,
        state: "",
        postalCode: "",
        country: "",
      };
      dispatch(
        setLocalProfile({
          ...localProfile,
          location: locations,
        })
      );
      dispatch(createProfile({ location: locations }, "editProfile"));
    } else {
      let locations = {
        type: "Point",
        coordinates: [marker.latitude, marker.longitude],
        address: "",
        city: location,
        state: "",
        postalCode: "",
        country: "",
      };
      dispatch(
        setLocalProfile({
          ...localProfile,
          location: locations,
        })
      );
      NavigationService.navigate(PROFESSION_INFO_SCREEN);
    }
  };

  return (
    <AppSafeAreaView style={{ paddingHorizontal: 20 }}>
      <KeyBoardAware
        contentContainerStyle={{ justifyContent: "space-between" }}
      >
        <View style={{ marginTop: 30 }}>
          {isFrom !== "editProfile" && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <ProgressBar currentStep={5} totalSteps={19} isSkip={true} />
            </View>
          )}

          <View
            style={{
              width: "100%",
              marginTop: 30,
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <AppText
              type={TWENTY_FIVE}
              color={BLACKOPACITY}
              weight={Poppins_REGULAR}
            >
              Add Location*
            </AppText>
            <AppText
              type={THIRTEEN}
              color={BLACKOPACITY}
              weight={Poppins_REGULAR}
            >
              Turn on location to find nearby matches.
            </AppText>
          </View>

          <View
            style={{
              width: "100%",
              height: 300,
              marginTop: 20,
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <MapView
              style={{ flex: 1 }}
              region={region}
              onRegionChangeComplete={setRegion}
              onPress={(e) => {
                const { latitude, longitude } = e.nativeEvent.coordinate;
                setMarker({ latitude, longitude });
                setLocation(`${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
              }}
            >
              {/* Free OpenStreetMap tiles */}
              <UrlTile
                urlTemplate={"https://tile.openstreetmap.org/{z}/{x}/{y}.png"}
                maximumZ={19}
                flipY={false}
              />
              <Marker
                coordinate={marker}
                draggable
                onDragEnd={(e) => {
                  const { latitude, longitude } = e.nativeEvent.coordinate;
                  setMarker({ latitude, longitude });
                  setLocation(
                    `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`
                  );
                }}
              />
            </MapView>
          </View>
          <Input
            placeholder={"Enter your address, area or postcode"}
            containerStyle={{ borderWidth: 1, borderColor: "#F1F1F1" }}
            mainContainer={{ width: "100%", marginBottom: 20 }}
            onChangeText={(val) => setLocation(val)}
            value={location}
          />

          <AppText
            style={{ color: "#666666" }}
            weight={Poppins_LIGHT}
            type={THIRTEEN}
          >
            This detail will appear on your public profile.
          </AppText>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "100%",
            marginVertical: "10%",
          }}
        >
          <TouchableOpacity
            style={{
              width: 50,
              height: 50,
              backgroundColor: colors.white,
              borderRadius: 50,
              alignItems: "center",
              justifyContent: "center",
            }}
            onPress={() => NavigationService.goBack()}
          >
            <FastImage
              source={backIcons}
              resizeMode="contain"
              style={{
                width: 20,
                height: 20,
                transform: [{ rotateX: "180deg" }, { rotateY: "3rad" }],
              }}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              width: 50,
              height: 50,
              backgroundColor: colors.white,
              borderRadius: 50,
              alignItems: "center",
              justifyContent: "center",
            }}
            onPress={handleSubmit}
          >
            <FastImage
              source={backIcons}
              resizeMode="contain"
              style={{ width: 20, height: 20 }}
            />
          </TouchableOpacity>
        </View>
      </KeyBoardAware>
    </AppSafeAreaView>
  );
};

export default LocationInfo;
