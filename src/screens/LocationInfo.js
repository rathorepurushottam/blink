import React, { useEffect, useRef, useState } from "react";
import { Keyboard, TouchableOpacity, View } from "react-native";
import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText, {
  BLACKOPACITY,
  Poppins_LIGHT,
  Poppins_REGULAR,
  THIRTEEN,
  TWENTY_FIVE,
} from "../common/AppText";
import ProgressBar from "../common/ProgressBar";
import { Input } from "../common/Input";
import FastImage from "react-native-fast-image";
import { backIcons } from "../helper/images";
import MapView, { Marker, UrlTile } from "react-native-maps";
import NavigationService from "../navigation/NavigationService";
import { colors } from "../theme/color";
import { PROFESSION_INFO_SCREEN } from "../navigation/routes";
import { useDispatch, useSelector } from "react-redux";
import Geolocation from "@react-native-community/geolocation";
import KeyBoardAware from "../common/KeyBoardAware";
import { setLoading, setLocalProfile } from "../slices/authSlice";
import { createProfile } from "../actions/profieActions";
import { toastAlert, getLocationFast } from "../helper/utility";
import { SpinnerSecond } from "../common/SnipperSecond";

const LocationInfo = ({ route }) => {
  const { isFrom = "" } = route?.params || {};
  const dispatch = useDispatch();
  const isActiveRef = useRef(true);
  const localProfile = useSelector((state) => state.auth.localProfile);
  const userProfile = useSelector((state) => state.profile.userProfile);

  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [location, setLocation] = useState("");
  const [userEdited, setUserEdited] = useState(false);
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
  const [addressInfo, setAddressInfo] = useState({
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

  // 🔹 Reverse Geocoding
  const reverseGeocode = async (lat, lng) => {
    try {
      dispatch(setLoading(true));
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`;
      const res = await fetch(url, {
        headers: {
          Accept: "application/json",
          "User-Agent": "blink-app/1.0",
        },
      });
      const data = await res.json();
      const addr = data?.address || {};
      const city = addr.city || addr.town || addr.village || addr.hamlet || "";
      const state = addr.state || "";
      const postalCode = addr.postcode || "";
      const country = addr.country || "";
      const formattedAddress = [city, state, postalCode]
        .filter(Boolean)
        .join(", ");

      setAddressInfo({
        address: formattedAddress,
        city,
        state,
        postalCode,
        country,
      });

      if (!userEdited) {
        setLocation(city || `${lat.toFixed(5)}, ${lng.toFixed(5)}`);
      }
    } catch (e) {
      console.warn("Reverse geocode failed", e);
    } finally {
      dispatch(setLoading(false));
    }
  };

  // 🔹 Forward Geocoding (when user types location)
  const forwardGeocode = async (cityName) => {
    if (!cityName) return;
    try {
      dispatch(setLoading(true));
      const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&q=${encodeURIComponent(
        cityName
      )}`;

      const res = await fetch(url, {
        headers: {
          Accept: "application/json",
          "User-Agent": "blink-app/1.0",
        },
      });
      const data = await res.json();

      if (!data || data.length === 0) {
        toastAlert.showToastError("Invalid location. Please enter a valid city.");
        return;
      }

      const place =
        data.find(
          (item) =>
            item.type === "city" ||
            item.type === "town" ||
            item.type === "village"
        ) || data[0];

      const { lat, lon } = place;
      const latitude = parseFloat(lat);
      const longitude = parseFloat(lon);

      setRegion((r) => ({
        ...r,
        latitude,
        longitude,
      }));
      setMarker({ latitude, longitude });

      const addr = place.address || {};
      setAddressInfo({
        address: place.display_name,
        city: addr.city || addr.town || addr.village || cityName,
        state: addr.state || "",
        postalCode: addr.postcode || "",
        country: addr.country || "",
      });
    } catch (e) {
      console.warn("Forward geocode failed", e);
    } finally {
      dispatch(setLoading(false));
    }
  };

  // 🔹 Prefill from saved profile
  useEffect(() => {
    if (localProfile?.location) {
      const loc = localProfile.location;
      const coords = Array.isArray(loc?.coordinates) ? loc.coordinates : null;
      if (coords?.length === 2) {
        const [lng, lat] = coords;
        setRegion((r) => ({ ...r, latitude: lat, longitude: lng }));
        setMarker({ latitude: lat, longitude: lng });
      }
      setAddressInfo({
        address: loc.address || "",
        city: loc.city || "",
        state: loc.state || "",
        postalCode: loc.postalCode || "",
        country: loc.country || "",
      });
      setLocation(loc.city || "");
    }
  }, [localProfile, userProfile]);

  // 🔹 Get current location on mount
  useEffect(() => {
    getLocationFast((pos) => {
      const { latitude, longitude } = pos.coords;
      setRegion((r) => ({ ...r, latitude, longitude }));
      setMarker({ latitude, longitude });
      reverseGeocode(latitude, longitude);
    }, isActiveRef);

    return () => {
      isActiveRef.current = false;
      Geolocation.clearWatch();
    };
  }, []);

  // 🔹 Keyboard show/hide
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

  // 🔹 Submit
  const handleSubmit = () => {
    if (!addressInfo.city && !location) {
      toastAlert.showToastError("Please Enter Location!");
      return;
    }

    let locations = {
      type: "Point",
      coordinates: [marker.longitude, marker.latitude],
      address: addressInfo.address,
      city: location,
      state: addressInfo.state,
      postalCode: addressInfo.postalCode,
      country: addressInfo.country,
    };

    setUserEdited(false);

    if (isFrom === "editProfile") {
      dispatch(setLocalProfile({ ...localProfile, location: locations }));
      dispatch(createProfile({ location: locations }, "editProfile"));
    } else {
      dispatch(setLocalProfile({ ...localProfile, location: locations }));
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
            <ProgressBar currentStep={5} totalSteps={19} isSkip={true} />
          )}

          <AppText
            type={TWENTY_FIVE}
            color={BLACKOPACITY}
            weight={Poppins_REGULAR}
            style={{ marginTop: 20 }}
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

          {/* Map */}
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
                reverseGeocode(latitude, longitude);
              }}
            >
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
                  reverseGeocode(latitude, longitude);
                }}
              />
            </MapView>
          </View>

          {/* Location Input */}
          <Input
            placeholder={"Enter your city or town"}
            containerStyle={{ borderWidth: 1, borderColor: "#F1F1F1" }}
            mainContainer={{ width: "100%", marginBottom: 20 }}
            value={location}
            onChangeText={(val) => {
              const clean = val.replace(/[^a-zA-Z\s]/g, "");
              setLocation(clean);
              setUserEdited(true);
            }}
            onSubmitEditing={() => forwardGeocode(location)} // 🔹 forward geocode on submit
          />

          <AppText
            style={{ color: "#666666" }}
            weight={Poppins_LIGHT}
            type={THIRTEEN}
          >
            This detail will appear on your public profile.
          </AppText>
        </View>

        {/* Navigation Buttons */}
        {!isKeyboardVisible && (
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
        )}
      </KeyBoardAware>
      <SpinnerSecond />
    </AppSafeAreaView>
  );
};

export default LocationInfo;
