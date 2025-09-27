import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import ScrollPicker from '../../util/ScrollPicker';
import { PhysicalData } from '../../styles/globalStyle';
import ScreenWrapper from '../../util/ScreenWrapper';
import NavigationButtons from '../../util/ForBackBtn';

const HEIGHTS = Array.from({ length: 111 }, (_, i) => 120 + i); // 120–169

export default function HeightSelect() {
  const [selectedHeight, setSelectedHeight] = useState(160);
  const navigation = useNavigation();
  const route = useRoute();
  const { gender } = route.params || {};

  const handleNext = () => {
    // Merge new data with existing params
    navigation.navigate('WeightSelectPage', {
      ...route.params,
      height: selectedHeight,
    });
  };

  return (
    <ScreenWrapper>
      <View style={PhysicalData.container}>
        <View style={PhysicalData.header}>
          <Text style={PhysicalData.title}>WHAT'S YOUR HEIGHT?</Text>
          <Text style={PhysicalData.subtitle}>
            THIS HELPS US CREATE YOUR PERSONALIZED PLAN
          </Text>
        </View>
        <ScrollPicker
          data={HEIGHTS}
          unit="cm"
          initialValue={selectedHeight}
          onValueChange={value => setSelectedHeight(value)}
        />
        <NavigationButtons showBack={true} onNext={handleNext} />
      </View>
    </ScreenWrapper>
  );
}
