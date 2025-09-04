import React from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  borderWidth,
  inputHeight,
  smallButtonHeight,
  universalPaddingHorizontal,
} from '../theme/dimens.js';
import {poppinsBold, poppinsMedium, poppinsRegular} from '../theme/typography';
import {colors} from '../theme/color';
import {eye_close_icon, eye_open_icon, searchIcon} from '../helper/images.js';
// import TouchableOpacityView from './TouchableOpacityView';
// import FastImage from 'react-native-fast-image';
// import {Button} from './Button';
import {AppText, FOURTEEN, SECOND, WHITE} from './AppText';
import FastImage from 'react-native-fast-image';

const Input = ({
  value,
  placeholder,
  onChangeText,
  onEndEditing,
  keyboardType,
  assignRef,
  onSubmitEditing,
  multiline,
  containerStyle,
  inputStyle,
  onPressVisible,
  secureTextEntry,
  isSecure,
  isOtp,
  onSendOtp,
  otpText,
  title,
  mainContainer,
  isSearch,
  onfocus,
  onBlur,
  maxLength,
  ...props
}) => {
  return (
    <View style={mainContainer}>
      {title && <AppText style={styles.title}>{title}</AppText>}
      <View style={[styles.container, title && {marginTop: 5}, containerStyle]}>
      {isSearch && (
          <FastImage source={searchIcon} style={{width: 16, height: 16, paddingLeft: 30}} resizeMode="contain" />
        )}
        <TextInput
          {...props}
          placeholder={placeholder}
          placeholderTextColor={colors.secondaryText}
          autoCorrect={false}
          style={[styles.inputF, inputStyle]}
          value={value}
          onChangeText={onChangeText}
          onEndEditing={onEndEditing}
          onSubmitEditing={onSubmitEditing}
          keyboardType={keyboardType}
          ref={component => {
            assignRef && assignRef(component);
          }}
          multiline={multiline}
          secureTextEntry={secureTextEntry}
          onFocus={onfocus}
          onBlur={onBlur}
          maxLength={maxLength}
        />
        {isSecure && (
          <TouchableOpacity
            style={styles.eyeIconContainer}
            onPress={onPressVisible}>
            <FastImage
              source={secureTextEntry ? eye_open_icon : eye_close_icon}
              style={styles.eyeIcon}
              resizeMode="contain"
              tintColor={colors.black}
            />
          </TouchableOpacity>
        )}
        {/* {isOtp && (
          <Button
            children={otpText}
            titleStyle={styles.titleStyle}
            containerStyle={styles.containerStyle}
            onPress={onSendOtp}
          />
        )} */}
        
      </View>
    </View>
  );
};

export {Input};
const styles = StyleSheet.create({
  inputF: {
    fontFamily: poppinsRegular,
    fontSize: 14,
    color: colors.black,
    height: inputHeight,
    flex: 1
  },

  container: {
    marginTop: 15,
    height: inputHeight,
    // borderWidth: borderWidth,
    // borderColor: colors.inputBorder,
    borderRadius: 15,
    paddingHorizontal: universalPaddingHorizontal,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
  },
  eyeIcon: {
    height: 22,
    width: 22,
  },
  eyeIconContainer: {
    height: inputHeight,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  otpContainer: {
    height: smallButtonHeight,
  },
  titleStyle: {
    fontSize: 12,
  },
  containerStyle: {
    height: smallButtonHeight,
    paddingHorizontal: 15,
  },
  title: {
    marginTop: 15,
  },
});