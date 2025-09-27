import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  PanResponder,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import NavigationButtons from '../../util/ForBackBtn';
import ScreenWrapper from '../../util/ScreenWrapper';
import colors from '../../styles/color';

const { width } = Dimensions.get('window');
const DIAL_SIZE = width * 0.7;
const INNER_DIAL_SIZE = DIAL_SIZE * 0.6;
const NUMBERS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const AGE_MIN = 12;
const AGE_MAX = 80;

// Define styles before the component
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    color: colors.MajorText,
    marginBottom: 20,
    fontWeight: '600',
  },
  dialContainer: {
    height: DIAL_SIZE + 50,
    width: DIAL_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  dial: {
    position: 'absolute',
    backgroundColor: colors.background,
    borderWidth: 2,
    borderColor: colors.neonGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberContainer: {
    position: 'absolute',
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.MinorText,
  },
  centerDisplay: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.neonGreen + '20',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.neonGreen,
  },
  selectedAge: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.MajorText,
  },
});

export default function AgeSelect() {
  const navigation = useNavigation();
  const route = useRoute();
  const [selectedAge, setSelectedAge] = useState(25);
  const [tens, setTens] = useState(2);
  const [ones, setOnes] = useState(5);
  const tensRotation = useRef(new Animated.Value(0)).current;
  const onesRotation = useRef(new Animated.Value(0)).current;

  // Update selected age when digits change
  useEffect(() => {
    const age = tens * 10 + ones;
    if (age >= AGE_MIN && age <= AGE_MAX) {
      setSelectedAge(age);
    }
  }, [tens, ones]);

  // Create pan responders for both dials
  const createPanResponder = isTens => {
    let accumulatedRotation = 0;
    let lastAngle = 0;
    const rotationRef = isTens ? tensRotation : onesRotation;
    const setDigit = isTens ? setTens : setOnes;

    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (_, gestureState) => {
        lastAngle =
          (Math.atan2(
            gestureState.y0 - DIAL_SIZE / 2,
            gestureState.x0 - DIAL_SIZE / 2,
          ) *
            180) /
          Math.PI;
      },
      onPanResponderMove: (_, gestureState) => {
        const centerX = DIAL_SIZE / 2;
        const centerY = DIAL_SIZE / 2;
        const angle =
          (Math.atan2(
            gestureState.moveY - centerY,
            gestureState.moveX - centerX,
          ) *
            180) /
          Math.PI;

        let angleDiff = angle - lastAngle;
        if (Math.abs(angleDiff) > 180) {
          angleDiff = angleDiff > 0 ? angleDiff - 360 : angleDiff + 360;
        }

        accumulatedRotation += angleDiff;
        rotationRef.setValue(accumulatedRotation);
        lastAngle = angle;
      },
      onPanResponderRelease: () => {
        const currentRotation = ((accumulatedRotation % 360) + 360) % 360;
        const digitAngle = 360 / NUMBERS.length;
        const targetDigit =
          Math.round(currentRotation / digitAngle) % NUMBERS.length;
        const adjustedDigit = (NUMBERS.length - targetDigit) % NUMBERS.length;

        setDigit(NUMBERS[adjustedDigit]);

        const targetRotation =
          360 - digitAngle * NUMBERS.indexOf(adjustedDigit);
        Animated.spring(isTens ? tensRotation : onesRotation, {
          toValue: targetRotation,
          friction: 10,
          useNativeDriver: true,
        }).start();
      },
    });
  };

  const tensPanResponder = useRef(createPanResponder(true)).current;
  const onesPanResponder = useRef(createPanResponder(false)).current;

  const handleNext = () => {
    // Merge new data with existing params
    navigation.navigate('GoalSelectPage', {
      ...route.params,
      age: selectedAge,
    });
  };

  // Render numbers around a circle
  const renderNumbers = (numbers, size, isTens = false) => {
    const radius = size / 2;
    const numberRadius = radius - 30;
    const panHandlers = isTens
      ? tensPanResponder.panHandlers
      : onesPanResponder.panHandlers;
    const rotation = (isTens ? tensRotation : onesRotation).interpolate({
      inputRange: [-360, 360],
      outputRange: ['-360deg', '360deg'],
    });

    return (
      <Animated.View
        {...panHandlers}
        style={[
          styles.dial,
          {
            width: size,
            height: size,
            borderRadius: radius,
            transform: [{ rotate: rotation }],
          },
        ]}
      >
        {numbers.map((num, index) => {
          const angle = index * 36 - 90;
          const radian = (angle * Math.PI) / 180;
          const x = radius + numberRadius * Math.cos(radian);
          const y = radius + numberRadius * Math.sin(radian);

          return (
            <TouchableOpacity
              key={index}
              style={[styles.numberContainer, { left: x - 15, top: y - 15 }]}
              onPress={() => {
                const targetRotation = 360 - 36 * index;

                Animated.spring(isTens ? tensRotation : onesRotation, {
                  toValue: targetRotation,
                  friction: 10,
                  useNativeDriver: true,
                }).start();

                if (isTens) setTens(num);
                else setOnes(num);
              }}
            >
              <Text style={styles.numberText}>{num}</Text>
            </TouchableOpacity>
          );
        })}
      </Animated.View>
    );
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>How old are you?</Text>

        <View style={styles.dialContainer}>
          {/* Outer dial (tens) */}
          {renderNumbers([1, 2, 3, 4, 5, 6, 7, 8], DIAL_SIZE, true)}

          {/* Inner dial (ones) */}
          {renderNumbers(NUMBERS, INNER_DIAL_SIZE)}

          {/* Center display */}
          <View style={styles.centerDisplay}>
            <Text style={styles.selectedAge}>{selectedAge}</Text>
          </View>
        </View>

        <NavigationButtons
          onNext={handleNext}
          showBack={true}
          nextLabel="Continue"
        />
      </View>
    </ScreenWrapper>
  );
}
