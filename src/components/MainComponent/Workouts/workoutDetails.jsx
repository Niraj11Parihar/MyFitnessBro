import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import detailedWorkouts from '../../../Data/workout_details.json';
import colors from '../../../styles/color';
import ScreenWrapper from '../../../util/ScreenWrapper';
const { width } = Dimensions.get('window');

export const WorkoutDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { planId, planTitle, planSubtitle, planImage } = route.params;
  const [plan, setPlan] = useState(null);
  const [activeTab, setActiveTab] = useState('exercises');

  useEffect(() => {
    const foundPlan = detailedWorkouts.workout_plans.find(
      item => item.plan_id === planId,
    );
    setPlan(foundPlan);
  }, [planId]);

  const renderExerciseItem = workout => (
    <View key={workout.workout_id} style={styles.exerciseCard}>
      <Image
        source={{ uri: workout.workout_image_url }}
        style={styles.exerciseImage}
      />
      <View style={styles.exerciseInfo}>
        <Text style={styles.exerciseName}>{workout.workout_name}</Text>
        <Text style={styles.exerciseDescription}>
          {workout.workout_description}
        </Text>
        <Text style={styles.repsSets}>{workout.reps_sets}</Text>

        <View style={styles.detailsContainer}>
          <Text style={styles.detailTitle}>Execution:</Text>
          <Text style={styles.detailText}>{workout.execution_tips}</Text>

          <Text style={styles.detailTitle}>Hypertrophy Focus:</Text>
          <Text style={styles.detailText}>{workout.hypertrophy_tips}</Text>

          <Text style={styles.detailTitle}>Pro Tips:</Text>
          <Text style={styles.detailText}>{workout.pro_tips}</Text>

          <Text style={styles.detailTitle}>Muscles Targeted:</Text>
          <Text style={styles.detailText}>
            {workout.muscles_targeted.join(', ')}
          </Text>

          <Text style={styles.detailTitle}>Variations:</Text>
          <Text style={styles.detailText}>{workout.variations.join(', ')}</Text>
        </View>
      </View>
    </View>
  );

  const renderPlanInfo = () => (
    <View style={styles.planInfoContainer}>
      <Image source={{ uri: plan.plan_image_url }} style={styles.planImage} />
      <Text style={styles.planTitle}>{plan.plan_title}</Text>
      <Text style={styles.planSubtitle}>{plan.plan_subtitle}</Text>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>About This Program</Text>
        <Text style={styles.paragraph}>{plan.plan_description}</Text>

        <Text style={styles.sectionTitle}>Hypertrophy Principles</Text>
        <Text style={styles.paragraph}>{plan.hypertrophy_principles}</Text>

        <Text style={styles.sectionTitle}>Training Guidelines</Text>
        <Text style={styles.paragraph}>
          • Perform workouts 3-4 times per week with at least one rest day
          between sessions
          {'\n'}• Focus on proper form before increasing weight or intensity
          {'\n'}• Maintain a workout log to track progress
          {'\n'}• Stay hydrated and fuel your body with proper nutrition
          {'\n'}• Get 7-9 hours of quality sleep for optimal recovery
        </Text>
      </View>
    </View>
  );

  if (!plan) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading workout details...</Text>
      </View>
    );
  }

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {plan.plan_title}
          </Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'exercises' && styles.activeTab]}
            onPress={() => setActiveTab('exercises')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'exercises' && styles.activeTabText,
              ]}
            >
              Exercises
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'info' && styles.activeTab]}
            onPress={() => setActiveTab('info')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'info' && styles.activeTabText,
              ]}
            >
              Program Info
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView style={styles.content}>
          {activeTab === 'exercises'
            ? plan.workouts.map(workout => renderExerciseItem(workout))
            : renderPlanInfo()}
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: colors.cardBG,
    borderBottomWidth: 1,
    borderBottomColor: colors.bottomLine,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 24,
    color: colors.secondary,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.MajorText,
    textAlign: 'center',
    flex: 1,
    paddingHorizontal: 16,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardBG,
    borderBottomWidth: 1,
    borderBottomColor: colors.bottomLine,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: colors.secondary,
  },
  tabText: {
    color: colors.MinorText,
    fontSize: 16,
    fontWeight: '500',
  },
  activeTabText: {
    color: colors.MajorText,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  exerciseCard: {
    backgroundColor: colors.cardBG,
    borderRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
  },
  exerciseImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  exerciseInfo: {
    padding: 16,
  },
  exerciseName: {
    color: colors.neonGreen,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  exerciseDescription: {
    color: colors.MinorText,
    fontSize: 16,
    marginBottom: 8,
    lineHeight: 22,
  },
  repsSets: {
    color: colors.secondary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  detailsContainer: {
    marginTop: 8,
  },
  detailTitle: {
    color: colors.MajorText,
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 4,
  },
  detailText: {
    color: colors.MinorText,
    fontSize: 14,
    lineHeight: 20,
  },
  planInfoContainer: {
    backgroundColor: colors.cardBG,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  planImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 16,
  },
  planTitle: {
    color: colors.MajorText,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  planSubtitle: {
    color: colors.MinorText,
    fontSize: 16,
    marginBottom: 16,
  },
  infoSection: {
    marginTop: 8,
  },
  sectionTitle: {
    color: colors.MajorText,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  paragraph: {
    color: colors.MinorText,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  loadingText: {
    color: colors.MajorText,
    textAlign: 'center',
    marginTop: 20,
  },
});
