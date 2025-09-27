import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ProfileStyles } from '../../styles/globalStyle';
import ScreenWrapper from '../../util/ScreenWrapper';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { gender, age, height, weight, goal, targetWeight, period } =
  route.params || {};
  const userInfo = {
    age: age,
    height: height,
    weight: weight,
    gender: gender,
    goal: goal,
  };

  return (
    <ScreenWrapper contentContainerStyle={ProfileStyles.pageContainer}>
      {/* Header */}
      {/* Profile Info */}
      <View style={ProfileStyles.profileContent}>
        <View style={ProfileStyles.profileHeader}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' }}
            style={ProfileStyles.profilePageImage}
          />
          <Text style={ProfileStyles.profileName}>Alex</Text>
          <Text style={ProfileStyles.profileGoal}>Goal: {userInfo.goal}</Text>
        </View>

        {/* Stats Grid */}
        <View style={ProfileStyles.statsGrid}>
          <View style={ProfileStyles.statCard}>
            <Text style={ProfileStyles.statLabel}>Height</Text>
            <Text style={ProfileStyles.statValue}>{userInfo.height} cm</Text>
          </View>
          <View style={ProfileStyles.statCard}>
            <Text style={ProfileStyles.statLabel}>Weight</Text>
            <Text style={ProfileStyles.statValue}>{userInfo.weight} kg</Text>
          </View>
          <View style={ProfileStyles.statCard}>
            <Text style={ProfileStyles.statLabel}>Age</Text>
            <Text style={ProfileStyles.statValue}>{userInfo.age}</Text>
          </View>
        </View>

        {/* Settings List */}
        <View style={ProfileStyles.settingsList}>
          <TouchableOpacity style={ProfileStyles.settingsItem}>
            <Text style={ProfileStyles.settingsText}>Account Settings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={ProfileStyles.settingsItem}>
            <Text style={ProfileStyles.settingsText}>Notifications</Text>
          </TouchableOpacity>
          <TouchableOpacity style={ProfileStyles.settingsItem}>
            <Text style={ProfileStyles.settingsText}>Help Center</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[ProfileStyles.settingsItem]}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={[ProfileStyles.settingsText]}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenWrapper>
  );
}
