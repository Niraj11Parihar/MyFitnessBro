import React from 'react';
import { View, Text, ImageBackground, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { IntroStyles } from '../../styles/globalStyle';
import NavigationButtons from '../../util/ForBackBtn';
import ScreenWrapper from '../../util/ScreenWrapper';

export default function IntroTwo() {
  const navigation = useNavigation();

  const handleNext = () => {
    navigation.navigate('GenderSelectPage');
  };

  return (
    <ScreenWrapper>
      <ImageBackground
        source={require('../../assets/images/introTwoBg.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      >
        <View style={IntroStyles.overlay}>
          <View style={IntroStyles.contentWrapper}>
            <Text style={IntroStyles.heading}>
              ACTION IS THE KEY TO ALL SUCCESS
            </Text>

            <View style={IntroStyles.dotsContainer}>
              <View style={IntroStyles.dot} />
              <View style={[IntroStyles.dot, IntroStyles.dotActive]} />
              <View style={IntroStyles.dot} />
            </View>

            <NavigationButtons
              onNext={handleNext}
              showBack={true}
              nextLabel="Start Now"
            />
          </View>
        </View>
      </ImageBackground>
    </ScreenWrapper>
  );
}
