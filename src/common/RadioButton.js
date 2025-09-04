import React from 'react';
import {TouchableOpacity, View, Text, StyleSheet} from 'react-native';

const RadioButton = ({label, value, selected, onPress}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(value)}>
      <View style={styles.radioOuter}>
        {selected === value && <View style={styles.radioInner} />}
      </View>
      {/* <Text style={styles.label}>{label}</Text> */}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  radioOuter: {
    height: 25,
    width: 25,
    borderRadius: 12,
    // borderWidth: 2,
    backgroundColor: "#F1F1F1",
    // borderColor: '#FFC107', // Yellow
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    height: 14,
    width: 14,
    borderRadius: 8,
    backgroundColor: '#471749',
  },
  label: {
    marginLeft: 10,
    fontSize: 16,
    color: '#FFF',
  },
});

export default RadioButton;
