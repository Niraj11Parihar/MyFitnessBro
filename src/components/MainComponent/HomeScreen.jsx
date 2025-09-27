import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { LinearGradient } from 'react-native-svg';
import ScreenWrapper from '../../util/ScreenWrapper';
import { HomeScreenStyles } from '../../styles/globalStyle';
import colors from '../../styles/color';
const API_URL = 'https://apifreellm.com/api/chat';

export default function HomeScreen() {
  const route = useRoute();
  const { gender, age, height, weight, goal, targetWeight, period } = route.params || {};
  const [loading, setLoading] = useState(true);
  const [suggestion, setSuggestion] = useState(null);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [error, setError] = useState(null); // Add error state

  useEffect(() => {
    // Animate fade in
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const generateSuggestion = async () => {
    setLoading(true);
    setError(null); // Clear previous errors
    setSuggestion(null); // Clear previous suggestion

    const userPrompt = `You are a world-class personal fitness and nutrition coach. Your goal is to provide a complete, actionable, and encouraging plan for a user based on their profile.
    
    The user's data is as follows:
    - Gender: ${gender}
    - Age: ${age} years old
    - Height: ${height} cm
    - Current Weight: ${weight} kg
    - Primary Goal: ${goal}
    - Target Weight: ${targetWeight} kg
    - Target Period: ${period} weeks
    
    Please provide a comprehensive and highly personalized 7-day plan. Format your response as a single JSON object with the following structure:
    {
      "workoutPlan": [
        {
          "day": "Day 1",
          "workouts": [
            "Full-Body Strength: Squats (3 sets of 10 reps)",
            "Push-ups (3 sets to failure)"
          ]
        },
        {
          "day": "Day 2",
          "workouts": [
            "Cardio: 30 minutes of jogging or brisk walking"
          ]
        }
      ],
      "mealPlan": [
        {
          "day": "Day 1",
          "meals": {
            "breakfast": "Scrambled eggs with spinach",
            "lunch": "Grilled chicken salad", 
            "dinner": "Salmon with roasted vegetables"
          }
        }
      ],
      "encouragingMessage": "A short, encouraging message."
    }`;

    try {
      const payload = { message: userPrompt };
      console.log('📤 Sending payload:', JSON.stringify(payload, null, 2));

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`HTTP Error ${response.status}:`, errorText);
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        const generatedText = result.response;
        let cleanedText = generatedText.trim();
        cleanedText = cleanedText.replace(/```(json)?\s*|\s*```/g, '');
        const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          cleanedText = jsonMatch[0];
        }
        try {
          const plan = JSON.parse(cleanedText);
          setSuggestion(plan);
        } catch (parseError) {
          console.error('❌ JSON Parse Error:', parseError);
          console.error('❌ Failed to parse:', cleanedText);
          throw new Error(`Failed to parse response as JSON: ${parseError.message}`);
        }
      } else {
        const errorMsg = `API returned error status: ${result.error || 'Unknown error'}`;
        console.error('❌ API Error:', errorMsg);
        throw new Error(errorMsg);
      }
    } catch (e) {
      console.error('❌ Complete error details:', {
        name: e.name,
        message: e.message,
        stack: e.stack,
      });
      
      const errorMessage = e.message || 'An unknown error occurred';
      setError(errorMessage);
      setSuggestion(`Error: ${errorMessage}`);
      
      // Show alert for debugging
      Alert.alert(
        'API Error',
        errorMessage,
        [
          { text: 'OK' },
          { text: 'Retry', onPress: () => handleRetry() }
        ]
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    console.log('🔄 Retry button pressed');
    setHasGenerated(false); // Reset the flag to allow regeneration
    generateSuggestion();
  };

  useEffect(() => {
    const allDataPresent = gender && age && height && weight && goal && targetWeight && period;
    if (allDataPresent && !hasGenerated) {
      generateSuggestion();
      setHasGenerated(true);
    } else if (!allDataPresent) {
      setLoading(false);
      setSuggestion('Please complete all the onboarding steps to get your personalized plan.');
      console.log('⚠️ Missing required data for plan generation');
    }
  }, [gender, age, height, weight, goal, targetWeight, period, hasGenerated]);

  const calculateBMI = () => {
    if (height && weight) {
      const heightInM = height / 100;
      return (weight / (heightInM * heightInM)).toFixed(1);
    }
    return 'N/A';
  };

  const getWeightChange = () => {
    if (weight && targetWeight) {
      const change = targetWeight - weight;
      return change > 0 ? `+${change}kg` : `${change}kg`;
    }
    return 'N/A';
  };

  return (
    <ScreenWrapper>
      <View style={HomeScreenStyles.container}>
        <LinearGradient
          colors={[colors.background, colors.cardBG, colors.background]}
          style={HomeScreenStyles.backgroundGradient}
        />
        
        <Animated.ScrollView
          style={{ opacity: fadeAnim }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          {/* Header */}
          <View style={HomeScreenStyles.header}>
            <Text style={HomeScreenStyles.welcomeText}>Welcome back</Text>
            <View style={HomeScreenStyles.titleContainer}>
              <Text style={HomeScreenStyles.mainTitle}>Your Fitness Journey</Text>
              <Text style={HomeScreenStyles.subtitle}>
                Personalized coaching for extraordinary results
              </Text>
            </View>
            <View style={HomeScreenStyles.statusIndicator}>
              <View style={HomeScreenStyles.statusDot} />
              <Text style={HomeScreenStyles.statusText}>Plan Active</Text>
            </View>
          </View>

          {/* Profile Metrics */}
          <View style={HomeScreenStyles.profileCard}>
            <Text style={HomeScreenStyles.profileTitle}>Your Metrics</Text>
            <View style={HomeScreenStyles.metricsGrid}>
              <View style={HomeScreenStyles.metricCard}>
                <Text style={HomeScreenStyles.metricValue}>{age || '--'}</Text>
                <Text style={HomeScreenStyles.metricLabel}>Years</Text>
              </View>
              <View style={HomeScreenStyles.metricCard}>
                <Text style={HomeScreenStyles.metricValue}>{height || '--'}</Text>
                <Text style={HomeScreenStyles.metricLabel}>Height (cm)</Text>
              </View>
              <View style={HomeScreenStyles.metricCard}>
                <Text style={HomeScreenStyles.metricValue}>{weight || '--'}</Text>
                <Text style={HomeScreenStyles.metricLabel}>Current (kg)</Text>
              </View>
              <View style={HomeScreenStyles.metricCard}>
                <Text style={HomeScreenStyles.metricValue}>{calculateBMI()}</Text>
                <Text style={HomeScreenStyles.metricLabel}>BMI</Text>
              </View>
            </View>
          </View>

          {/* Goal Card */}
          <View style={HomeScreenStyles.goalCard}>
            <Text style={HomeScreenStyles.goalTitle}>Primary Goal</Text>
            <Text style={HomeScreenStyles.goalDescription}>
              {goal || 'Complete your profile to see your goal'}
            </Text>
            {targetWeight && weight && (
              <View style={HomeScreenStyles.progressBar}>
                <View style={[HomeScreenStyles.progressFill, { width: '30%' }]} />
              </View>
            )}
          </View>

          {/* Plan Content */}
          <View style={HomeScreenStyles.planContainer}>
            {loading ? (
              <View style={HomeScreenStyles.loadingCard}>
                <ActivityIndicator size="large" color={colors.accent} />
                <Text style={HomeScreenStyles.loadingTitle}>Crafting Your Plan</Text>
                <Text style={HomeScreenStyles.loadingSubtitle}>
                  Our AI coach is analyzing your profile and creating a personalized fitness and nutrition plan just for you...
                </Text>
              </View>
            ) : suggestion ? (
              typeof suggestion === 'string' ? (
                <View style={HomeScreenStyles.errorCard}>
                  <Text style={HomeScreenStyles.errorTitle}>Plan Generation Issue</Text>
                  <Text style={HomeScreenStyles.errorText}>{suggestion}</Text>
                  <TouchableOpacity 
                    style={HomeScreenStyles.actionButton}
                    onPress={handleRetry}
                  >
                    <Text style={HomeScreenStyles.actionButtonText}>Try Again</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View>
                  {/* Workout Plan */}
                  <View style={HomeScreenStyles.planCard}>
                    <View style={HomeScreenStyles.planHeader}>
                      <Text style={HomeScreenStyles.planHeaderTitle}>🏋️ Workout Plan</Text>
                    </View>
                    <View style={HomeScreenStyles.planContent}>
                      {suggestion.workoutPlan?.map((dayPlan, index) => (
                        <View key={index} style={HomeScreenStyles.daySection}>
                          <Text style={HomeScreenStyles.dayTitle}>{dayPlan.day}</Text>
                          {dayPlan.workouts.map((workout, workoutIndex) => (
                            <View key={workoutIndex} style={HomeScreenStyles.exerciseItem}>
                              <View style={HomeScreenStyles.exerciseBullet} />
                              <Text style={HomeScreenStyles.exerciseText}>{workout}</Text>
                            </View>
                          ))}
                        </View>
                      ))}
                    </View>
                  </View>

                  {/* Meal Plan */}
                  <View style={HomeScreenStyles.planCard}>
                    <View style={HomeScreenStyles.planHeader}>
                      <Text style={HomeScreenStyles.planHeaderTitle}>🥗 Nutrition Plan</Text>
                    </View>
                    <View style={HomeScreenStyles.planContent}>
                      {suggestion.mealPlan?.map((dayPlan, index) => (
                        <View key={index} style={HomeScreenStyles.daySection}>
                          <Text style={HomeScreenStyles.dayTitle}>{dayPlan.day}</Text>
                          <View style={HomeScreenStyles.mealSection}>
                            <Text style={HomeScreenStyles.mealTypeLabel}>Breakfast</Text>
                            <Text style={HomeScreenStyles.mealText}>{dayPlan.meals.breakfast}</Text>
                          </View>
                          <View style={HomeScreenStyles.mealSection}>
                            <Text style={HomeScreenStyles.mealTypeLabel}>Lunch</Text>
                            <Text style={HomeScreenStyles.mealText}>{dayPlan.meals.lunch}</Text>
                          </View>
                          <View style={HomeScreenStyles.mealSection}>
                            <Text style={HomeScreenStyles.mealTypeLabel}>Dinner</Text>
                            <Text style={HomeScreenStyles.mealText}>{dayPlan.meals.dinner}</Text>
                          </View>
                        </View>
                      ))}
                    </View>
                  </View>

                  {/* Encouragement */}
                  {suggestion.encouragingMessage && (
                    <View style={HomeScreenStyles.encouragementCard}>
                      <Text style={HomeScreenStyles.encouragementIcon}>🎯</Text>
                      <Text style={HomeScreenStyles.encouragementTitle}>You've Got This!</Text>
                      <Text style={HomeScreenStyles.encouragementText}>
                        {suggestion.encouragingMessage}
                      </Text>
                      <TouchableOpacity style={HomeScreenStyles.actionButton}>
                        <Text style={HomeScreenStyles.actionButtonText}>Start Today</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              )
            ) : null}
          </View>
        </Animated.ScrollView>
      </View>
    </ScreenWrapper>
  );
}