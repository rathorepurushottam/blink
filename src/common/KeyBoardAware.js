import React from 'react';
import { StyleSheet } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';

const KeyBoardAware = (props) => {
  return (
    <SafeAreaView style={styles.flex}>
      <KeyboardAwareScrollView
        {...props}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
        enableAutomaticScroll={false} // 👈 fix gap
        extraScrollHeight={0} // 👈 no artificial padding
        contentContainerStyle={[
          styles.scrollContent,
          props.contentContainerStyle,
        ]}
        style={[styles.mainContainer, props.style]}
        showsVerticalScrollIndicator={false}
      >
        {props.children}
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default KeyBoardAware;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1},
  mainContainer: { flex: 1 },
});
