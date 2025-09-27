import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icons from 'react-native-vector-icons/FontAwesome';
import { StyleSheet } from 'react-native';
import colors from '../styles/color';
import { NutritionScreen } from '../components/MainComponent/NutritionScreen';
import ProfileScreen from '../components/MainComponent/ProfileScreen';
import HomeWorkoutScreen from '../components/MainComponent/Workouts/WorkoutScreen';
import HomeScreen from '../components/MainComponent/HomeScreen';


const Tab = createBottomTabNavigator();

export default function BottomTabNavigator({ route }) {
  // Extract parameters from the route passed to this navigator
  const initialParams = route.params;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Workout') {
            iconName = 'anchor';
          } else if (route.name === 'Meals') {
            iconName = 'pagelines';
          } else if (route.name === 'Profile') {
            iconName = 'user';
          }

          return (
            <Icons
              name={iconName}
              size={20}
              color={focused ? colors.primary : colors.MinorText}
            />
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.MinorText,
        headerStyle: { backgroundColor: colors.cardBG },
        headerTintColor: colors.MajorText,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} initialParams={initialParams} />
      <Tab.Screen name="Workout" component={HomeWorkoutScreen} />
      <Tab.Screen name="Meals" component={NutritionScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen}  initialParams={initialParams} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.cardBG,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    paddingBottom: 5,
    height: 60,
    shadowColor: colors.shadow,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 5,
    elevation: 10, 
  },
});
