import React from 'react';
import { SafeAreaView, StatusBar, Platform, StyleSheet, View } from 'react-native';
import colors from '../styles/color';

const ScreenWrapper = ({ children }) => {
  return (
    <>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <View style={styles.container}>
        {children}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 0,
  },
});

export default ScreenWrapper;
