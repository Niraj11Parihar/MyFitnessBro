import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import Icons from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { ForBackBtnStyles } from '../styles/globalStyle';
import colors from '../styles/color';

export default function NavigationButtons({
  onBack,
  onNext,
  nextDisabled = false,
  nextLabel = 'Next',
  showBack = true,
  showNext = true,
}) {
  const navigation = useNavigation();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };

  return (
    <View style={ForBackBtnStyles.bottomRow}>
      {showBack ? (
        <TouchableOpacity
          style={ForBackBtnStyles.backButton}
          onPress={handleBack}
        >
          <Icons name="arrow-left" size={24} color={colors.MajorText} />
        </TouchableOpacity>
      ) : (
        <View style={ForBackBtnStyles.backButtonPlaceholder} />
      )}

      {showNext ? (
        <TouchableOpacity
          style={[
            ForBackBtnStyles.nextButton,
            { opacity: nextDisabled ? 0.5 : 1 },
          ]}
          onPress={onNext}
          disabled={nextDisabled}
        >
          <Text style={ForBackBtnStyles.nextText}>{nextLabel}</Text>
          <Icons name="arrow-right" size={16} color={colors.MajorText} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}
