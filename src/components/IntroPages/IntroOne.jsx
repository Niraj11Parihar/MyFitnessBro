import React from 'react';
import { View, Text, ImageBackground, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { IntroStyles } from '../../styles/globalStyle';
import NavigationButtons from '../../util/ForBackBtn';
import ScreenWrapper from '../../util/ScreenWrapper';

export default function IntroOne() {
  const navigation = useNavigation();

  const handleNext = () => {
    navigation.navigate('IntroTwoPage');
  };

  return (
    <ScreenWrapper style={{ flex: 1 }}>
      <ImageBackground
        source={require('../../assets/images/introOneBg.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      >
        <View style={IntroStyles.overlay}>
          <View style={IntroStyles.contentWrapper}>
            <Text style={IntroStyles.heading}>
              MEET YOUR COACH, START YOUR JOURNEY
            </Text>

            <NavigationButtons onNext={handleNext} showBack={false} />
          </View>
        </View>
      </ImageBackground>
    </ScreenWrapper>
  );
}

