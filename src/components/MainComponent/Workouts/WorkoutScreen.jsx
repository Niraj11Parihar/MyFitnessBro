import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ImageBackground,
  ScrollView,
} from 'react-native';
import { HomeStyle } from '../../../styles/globalStyle';
import colors from '../../../styles/color';
import { useNavigation } from '@react-navigation/native';
import Papa from 'papaparse';
import workoutPlans from '../../../Data/workout_plans.json';
import ScreenWrapper from '../../../util/ScreenWrapper';

// --- 1. Calculation Logic ---
const calculateNutritionalNeeds = userInfo => {
  const { age, height, weight, gender, goal } = userInfo;
  let bmr = 10 * weight + 6.25 * height - 5 * age;
  bmr += gender === 'male' ? 5 : -161;
  const tdee = bmr * 1.55;
  let calorieTarget = tdee;

  if (goal === 'slim') calorieTarget -= 500;
  else if (goal === 'muscle') calorieTarget += 300;

  return {
    calories: Math.round(calorieTarget),
    protein: Math.round(weight * 1.8),
    carbs: Math.round((calorieTarget * 0.45) / 4),
    fiber: Math.round((calorieTarget / 1000) * 14),
  };
};

// --- 2. Home Page Component ---
const WorkoutPage = ({ nutritionalData, consumedCalories, onAddMeal }) => {
  const [mealCalories, setMealCalories] = useState('');
  const navigation = useNavigation();

  const handleAddMeal = () => {
    const calories = parseInt(mealCalories, 10);
    if (!isNaN(calories) && calories > 0) {
      onAddMeal(calories);
      setMealCalories('');
    }
  };

  return (
    <ScreenWrapper>
      <ScrollView style={HomeStyle.pageContainer}>
        {/* Training Section */}
        <View>
          <Text style={HomeStyle.sectionTitle}>Personal Training</Text>
          {workoutPlans.map(plan => (
            <ImageBackground
              key={plan.plan_id}
              source={{ uri: plan.plan_image_url }}
              style={HomeStyle.trainingCard}
              imageStyle={HomeStyle.trainingCard}
            >
              <View style={HomeStyle.overlay}>
                <Text style={HomeStyle.trainingTitle}>{plan.plan_title}</Text>
                <Text style={HomeStyle.trainingSubtitle}>
                  {plan.plan_subtitle}
                </Text>

                <TouchableOpacity
                  style={HomeStyle.startButton}
                  onPress={() =>
                    navigation.navigate('WorkOutDetailPage', {
                      planId: plan.plan_id,
                      planTitle: plan.plan_title,
                      planSubtitle: plan.plan_subtitle,
                      planImage: plan.plan_image_url,
                    })
                  }
                >
                  <Text
                    style={{ fontWeight: 'bold', color: colors.background }}
                  >
                    Start
                  </Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

// --- Main App Component ---
export default function HomeWorkoutScreen() {
  const userInfo = {
    age: 28,
    height: 175,
    weight: 75,
    gender: 'male',
    goal: 'slim',
  };
  const nutritionalData = calculateNutritionalNeeds(userInfo);
  const [consumedCalories, setConsumedCalories] = useState(0);

  return (
    <WorkoutPage
      nutritionalData={nutritionalData}
      consumedCalories={consumedCalories}
      onAddMeal={cal => setConsumedCalories(prev => prev + cal)}
    />
  );
}
