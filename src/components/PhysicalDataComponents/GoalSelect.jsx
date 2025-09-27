import React, { useState, useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import ScreenWrapper from '../../util/ScreenWrapper';
import NavigationButtons from '../../util/ForBackBtn';
import { Scroller, GoalStyle } from '../../styles/globalStyle';

// --- Custom Hook for Long Press Functionality ---
const useLongPress = (callback, ms = 200, intervalMs = 100) => {
  const timeoutRef = useRef(null);
  const intervalRef = useRef(null);

  const start = useCallback(() => {
    callback(); // Fire once immediately
    timeoutRef.current = setTimeout(() => {
      intervalRef.current = setInterval(callback, intervalMs);
    }, ms);
  }, [callback, ms, intervalMs]);

  const stop = useCallback(() => {
    clearTimeout(timeoutRef.current);
    clearInterval(intervalRef.current);
  }, []);

  return {
    onPressIn: start,
    onPressOut: stop,
  };
};

// --- Goal Options ---
const goals = [
  { title: 'Get Slim', subtitle: 'Lose Weight' },
  { title: 'Gain Muscle', subtitle: 'Build Strength' },
  { title: 'Get Fit', subtitle: 'Boost Health' },
  { title: 'Maintenance', subtitle: 'Mind & Body' },
];

export default function GoalSelect() {
  const navigation = useNavigation();
  const route = useRoute();
  const [selectedGoal, setSelectedGoal] = useState('Get Slim');
  const [targetWeight, setTargetWeight] = useState(75);
  const [targetPeriod, setTargetPeriod] = useState(12);

  const handleNext = () => {
    navigation.navigate('MainTabs', {
      ...route.params,
      goal: selectedGoal,
      targetWeight: targetWeight,
      period: targetPeriod,
    });
  };

  // Stepper logic
  const decrementWeight = useCallback(
    () => setTargetWeight(w => Math.max(40, w - 1)),
    [],
  );
  const incrementWeight = useCallback(
    () => setTargetWeight(w => Math.min(150, w + 1)),
    [],
  );
  const decrementPeriod = useCallback(
    () => setTargetPeriod(p => Math.max(4, p - 1)),
    [],
  );
  const incrementPeriod = useCallback(
    () => setTargetPeriod(p => Math.min(52, p + 1)),
    [],
  );

  // Attach long press handlers
  const weightDecrementEvents = useLongPress(decrementWeight);
  const weightIncrementEvents = useLongPress(incrementWeight);
  const periodDecrementEvents = useLongPress(decrementPeriod);
  const periodIncrementEvents = useLongPress(incrementPeriod);

  // Goal Card Component
  const GoalCard = ({ title, subtitle }) => {
    const isSelected = selectedGoal === title;
    return (
      <TouchableOpacity
        style={[GoalStyle.goalCard, isSelected && GoalStyle.goalCardSelected]}
        onPress={() => setSelectedGoal(title)}
      >
        <Text
          style={[
            GoalStyle.goalCardTitle,
            isSelected && GoalStyle.goalCardTitleSelected,
          ]}
        >
          {title}
        </Text>
        <Text
          style={[
            GoalStyle.goalCardSubtitle,
            isSelected && GoalStyle.goalCardSubtitleSelected,
          ]}
        >
          {subtitle}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScreenWrapper>
      <View style={Scroller.container}>
        <View style={GoalStyle.header}>
          <Text style={Scroller.title}>DEFINE YOUR GOAL</Text>
          <Text style={Scroller.subtitle}>
            THIS HELPS US CREATE YOUR PERSONALIZED PLAN
          </Text>
        </View>

        {/* Goals Section */}
        <View style={GoalStyle.section}>
          <Text style={GoalStyle.sectionTitle}>WHAT'S YOUR PRIMARY GOAL?</Text>
          <View style={GoalStyle.goalGrid}>
            {goals.map(goal => (
              <GoalCard
                key={goal.title}
                title={goal.title}
                subtitle={goal.subtitle}
              />
            ))}
          </View>
        </View>

        {/* Target Weight Section */}
        <View style={GoalStyle.section}>
          <Text style={GoalStyle.sectionTitle}>WHAT'S YOUR TARGET WEIGHT?</Text>
          <View style={GoalStyle.stepperBox}>
            <TouchableOpacity
              style={GoalStyle.stepperButton}
              {...weightDecrementEvents}
            >
              <Text style={GoalStyle.stepperButtonText}>-</Text>
            </TouchableOpacity>

            <View style={GoalStyle.stepperValueDisplay}>
              <Text style={GoalStyle.stepperValue}>
                {targetWeight}
                <Text style={GoalStyle.stepperUnit}> kg</Text>
              </Text>
            </View>

            <TouchableOpacity
              style={GoalStyle.stepperButton}
              {...weightIncrementEvents}
            >
              <Text style={GoalStyle.stepperButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Target Period Section */}
        <View style={GoalStyle.section}>
          <Text style={GoalStyle.sectionTitle}>IN HOW MANY WEEKS?</Text>
          <View style={GoalStyle.stepperBox}>
            <TouchableOpacity
              style={GoalStyle.stepperButton}
              {...periodDecrementEvents}
            >
              <Text style={GoalStyle.stepperButtonText}>-</Text>
            </TouchableOpacity>

            <View style={GoalStyle.stepperValueDisplay}>
              <Text style={GoalStyle.stepperValue}>
                {targetPeriod}
                <Text style={GoalStyle.stepperUnit}> weeks</Text>
              </Text>
            </View>

            <TouchableOpacity
              style={GoalStyle.stepperButton}
              {...periodIncrementEvents}
            >
              <Text style={GoalStyle.stepperButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Navigation */}
        <NavigationButtons showBack={true} onNext={handleNext} />
      </View>
    </ScreenWrapper>
  );
}
