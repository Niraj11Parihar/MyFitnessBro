// AppNavigator.js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import Login from '../components/AuthComponents/Login';
import Register from '../components/AuthComponents/Registration';
import WeightSelect from '../components/PhysicalDataComponents/WeightSelect';
import HeightSelect from '../components/PhysicalDataComponents/HeightSelect';
import IntroTwo from '../components/IntroPages/IntroTwo';
import IntroOne from '../components/IntroPages/IntroOne';
import GenderSelect from '../components/PhysicalDataComponents/GenderSelect';
import AgeSelect from '../components/PhysicalDataComponents/AgeSelect';
import GoalSelect from '../components/PhysicalDataComponents/GoalSelect';

import { WorkoutDetailScreen } from '../components/MainComponent/Workouts/workoutDetails';
import BottomNavigationTab from '../util/TabNavigator';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='Login'>
        {/* Auth & Intro screens (no bottom nav) */}
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="IntroOnePage" component={IntroOne} />
        <Stack.Screen name="IntroTwoPage" component={IntroTwo} />
        <Stack.Screen name="GenderSelectPage" component={GenderSelect} />
        <Stack.Screen name="HeightSelectPage" component={HeightSelect} />
        <Stack.Screen name="WeightSelectPage" component={WeightSelect} />
        <Stack.Screen name="AgeSelectPage" component={AgeSelect} />
        <Stack.Screen name="GoalSelectPage" component={GoalSelect} />

        {/* 👇 This is your "Main App" with bottom tabs */}
        <Stack.Screen name="MainTabs" component={BottomNavigationTab} />

        {/* Detail screen outside tabs */}
        <Stack.Screen name="WorkOutDetailPage" component={WorkoutDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
