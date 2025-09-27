import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icons from 'react-native-vector-icons/Entypo';
import ScrollPicker from '../../util/ScrollPicker';
import { PhysicalData } from '../../styles/globalStyle';
import ScreenWrapper from '../../util/ScreenWrapper';
import NavigationButtons from '../../util/ForBackBtn';

const WEIGHTS = Array.from({ length: 166 }, (_, i) => 35 + i); // 120–169

export default function WeightSelect({ route }) {
  const [selectedWeight, setSelectedWeight] = useState(60);
  const navigation = useNavigation();

  const { height } = route.params || {};

  const handleNext = () => {
    navigation.navigate('AgeSelectPage', {
      ...route.params,
      weight: selectedWeight,
    });
  };

  return (
    <ScreenWrapper>
      <View style={PhysicalData.container}>
        <View style={PhysicalData.header}>
          <Text style={PhysicalData.title}>WHAT'S YOUR WEIGHTS?</Text>
          <Text style={PhysicalData.subtitle}>
            THIS HELPS US CREATE YOUR PERSONALIZED PLAN
          </Text>
        </View>

        <ScrollPicker
          data={WEIGHTS}
          unit="kg"
          initialValue={selectedWeight}
          onValueChange={value => setSelectedWeight(value)}
        />

        <NavigationButtons showBack={true} onNext={handleNext} />
      </View>
    </ScreenWrapper>
  );
}
