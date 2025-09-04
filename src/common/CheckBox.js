import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors } from "../theme/color";
import { poppinsMedium, poppinsRegular } from "../theme/typography";

const CheckBox = ({ label, selected, onPress }) => {
    return (
        <TouchableOpacity style={styles.radioContainer} onPress={onPress}>
        <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
          {selected && <View style={styles.radioInner} />}
        </View>
        <Text style={styles.radioLabel}>{label}</Text>
      </TouchableOpacity>
      );
};

export default CheckBox;

const styles = StyleSheet.create({
    radioContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 15,
    },
    radioOuter: {
      width: 24,
      height: 24,
      borderRadius: 12,
    //   borderWidth: 2,
    //   borderColor: "#555",
    backgroundColor: '#F1F1F1',
      justifyContent: "center",
      alignItems: "center",
      marginRight: 10,
    },
    radioOuterSelected: {
    //   borderColor: "#4CAF50",
    },
    radioInner: {
      height: 14,
      width: 14,
      borderRadius: 8,
      backgroundColor: '#471749',
    },
    radioLabel: {
      fontSize: 13,
      color: "#333",
      fontFamily: poppinsMedium
    },
  });