import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icons from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';
import colors from '../../styles/color';
import { GenderSelectStyles } from '../../styles/globalStyle';
import NavigationButtons from '../../util/ForBackBtn';
import ScreenWrapper from '../../util/ScreenWrapper';

export default function GenderSelect() {
  const [gender, setGender] = useState(null);
  const navigation = useNavigation();

  const handleNext = () => {
    navigation.navigate('HeightSelectPage', { gender });
  };

  return (
    <ScreenWrapper>
      <View style={GenderSelectStyles.container}>
        <View style={GenderSelectStyles.header}>
          <Text style={GenderSelectStyles.title}>TELL US ABOUT YOURSELF</Text>
          <Text style={GenderSelectStyles.subtitle}>
            TO GIVE YOU A BETTER EXPERIENCE WE NEED TO KNOW YOUR GENDER
          </Text>
        </View>

        <View style={GenderSelectStyles.genderOptions}>
          <TouchableOpacity
            onPress={() => setGender('male')}
            style={[
              GenderSelectStyles.genderButton,
              {
                backgroundColor:
                  gender === 'male' ? colors.secondary : colors.cardBG,
              },
            ]}
          >
            <Icons
              name="mars"
              size={28}
              color={gender === 'male' ? colors.background : '#fff'}
            />
            <Text
              style={[
                GenderSelectStyles.genderText,
                {
                  color:
                    gender === 'male' ? colors.background : colors.MinorText,
                },
              ]}
            >
              Male
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setGender('female')}
            style={[
              GenderSelectStyles.genderButton,
              {
                backgroundColor:
                  gender === 'female' ? colors.secondary : colors.cardBG,
              },
            ]}
          >
            <Icons
              name="venus"
              size={28}
              color={gender === 'female' ? colors.background : '#fff'}
            />
            <Text
              style={[
                GenderSelectStyles.genderText,
                {
                  color:
                    gender === 'female' ? colors.background : colors.MinorText,
                },
              ]}
            >
              Female
            </Text>
          </TouchableOpacity>
        </View>

        <NavigationButtons
          onBack={() => navigation.goBack('IntroTwoPage')}
          onNext={handleNext}
          nextDisabled={!gender}
        />
      </View>
    </ScreenWrapper>
  );
}
