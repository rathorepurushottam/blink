import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const KeyBoardAware = (props) => {
  if (Platform.OS === 'android') {
    return (
      <KeyboardAwareScrollView
        {...props}
        keyboardShouldPersistTaps="always"
        enableOnAndroid={true}
        enableAutomaticScroll={true}
        extraScrollHeight={20}
        keyboardOpeningTime={0}
        contentContainerStyle={[styles.scrollContent, props.contentContainerStyle]}
        style={[styles.mainContainer, props.style]}
        showsVerticalScrollIndicator={false}
      >
        {props.children}
      </KeyboardAwareScrollView>
    );
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.flex}>
      <ScrollView
        {...props}
        keyboardShouldPersistTaps="always"
        contentContainerStyle={[styles.scrollContent, props.contentContainerStyle]}
        style={[styles.mainContainer, props.style]}
        showsVerticalScrollIndicator={false}
      >
        {props.children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default KeyBoardAware;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 40 },
  mainContainer: { flex: 1 },
});