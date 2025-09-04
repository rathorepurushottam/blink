import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import FastImage from "react-native-fast-image";
import { backIcons } from "../helper/images";
import { colors } from "../theme/color";

const Dropdown = ({ data, selected, onSelect, placeholder, style }) => {
  const [open, setOpen] = useState(false);

  return (
    <View style={[style]}>
      {/* Selected Value */}
      <TouchableOpacity
        style={styles.dropdownHeader}
        onPress={() => setOpen(!open)}
      >
        <Text style={styles.dropdownHeaderText}>
          {selected ? selected : placeholder}
        </Text>
        <FastImage source={backIcons} style={{width: 15, height: 15, transform: `rotateX(180deg) rotateZ(${open ? '1.6' : '4.7'}rad)`,}} tintColor={colors.white}/>
        {/* <Text style={styles.dropdownArrow}>{open ? "▲" : "▼"}</Text> */}
      </TouchableOpacity>

      {/* Options */}
      {open && (
        <View style={styles.dropdownList}>
          <FlatList
            data={data}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  onSelect(item);
                  setOpen(false);
                }}
              >
                <Text style={styles.dropdownItemText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};

export default Dropdown;


const styles = StyleSheet.create({
  dropdownWrapper: {
    width: "100%",
  },
  dropdownHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // borderWidth: 1,
    // borderColor: "#aaa",
    borderRadius: 15,
    padding: 14,
    backgroundColor: "#0000004D",
  },
  dropdownHeaderText: {
    fontSize: 16,
    color: "#fff",
  },
  dropdownArrow: {
    fontSize: 16,
    color: "#fff",
  },
  dropdownList: {
    marginTop: 5,
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    backgroundColor: "#fff",
    maxHeight: 150,
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  dropdownItemText: {
    fontSize: 16,
    color: "#333",
  },
});
