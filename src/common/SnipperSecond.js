import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { useSelector } from 'react-redux';

const SpinnerSecond = ({ style }) => {
    const isLoading = useSelector(state => state.auth.isLoading);
    console.log(isLoading, "isLoading");
  return (
    <>
      {isLoading ? (
        <View style={[styles.spinnerStyle, style]}>
          <ActivityIndicator size={'large'} color={'#0146AB'} />
        </View>
      ) : (
        <></>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  spinnerStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    bottom: 0,
  },
});

export { SpinnerSecond };