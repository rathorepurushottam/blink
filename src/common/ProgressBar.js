import { StyleSheet, View, Dimensions } from "react-native";

const ProgressBar = ({ currentStep = 1, totalSteps = 18, isSkip = false }) => {
  const screenWidth = Dimensions.get("window").width;
  const length = screenWidth * (isSkip ? 0.89 : 0.8);

  // calculate percentage based on step
  const val = (currentStep / totalSteps) * 100;

  return (
    <View
      style={[
        styles.bar,
        {
          width: length,
          backgroundColor: "#FFFFFF",
        },
      ]}
    >
      <View
        style={[
          styles.bar,
          {
            width: (length * val) / 100,
            backgroundColor: "#471749",
          },
        ]}
      />
    </View>
  );
};

export default ProgressBar;

const styles = StyleSheet.create({
  bar: {
    height: 8,
    borderRadius: 100,
  },
});
