import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { AuthStyle } from '../../styles/globalStyle';
import Icons from 'react-native-vector-icons/FontAwesome';
import colors from '../../styles/color';

const LoginSchema = Yup.object().shape({
  emailOrPhone: Yup.string()
    .required('Email or Mobile is required')
    .test(
      'is-valid',
      'Enter valid email or 10-digit mobile number',
      value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || /^\d{10}$/.test(value)
    ),
  password: Yup.string().required('Password is required').min(6),
});

export default function Login() {
  const navigation = useNavigation();

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <ImageBackground
        source={require('../../assets/images/fitness-bg.png')}
        style={AuthStyle.background}
        imageStyle={{ resizeMode: 'cover' }}
      >
        <View style={AuthStyle.overlay}>
          {/* Top Bar */}
          <View style={AuthStyle.topBar}>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={AuthStyle.topText}>Sign up</Text>
            </TouchableOpacity>
          </View>

          <View style={AuthStyle.centeredFormView}>
            <Text style={AuthStyle.welcomeText}>WELCOME BACK, <Text style={AuthStyle.highlightText}>Niraj</Text></Text>
            
            <View style={AuthStyle.formWrapper}>
              <Formik
                initialValues={{ emailOrPhone: '', password: '' }}
                validationSchema={LoginSchema}
                onSubmit={values => {
                  console.log('Login Data:', values);
                  navigation.navigate('IntroOnePage');
                }}
              >
                {({
                  handleChange,
                  handleBlur,
                  handleSubmit,
                  values,
                  errors,
                  touched,
                }) => (
                  <>
                    <TextInput
                      style={AuthStyle.input}
                      placeholder="Email or Mobile Number"
                      placeholderTextColor={colors.MinorText}
                      value={values.emailOrPhone}
                      onChangeText={handleChange('emailOrPhone')}
                      onBlur={handleBlur('emailOrPhone')}
                      returnKeyType="next"
                    />
                    {touched.emailOrPhone && errors.emailOrPhone && (
                      <Text style={AuthStyle.error}>{errors.emailOrPhone}</Text>
                    )}

                    <TextInput
                      style={AuthStyle.input}
                      placeholder="Password"
                      placeholderTextColor={colors.MinorText}
                      value={values.password}
                      onChangeText={handleChange('password')}
                      onBlur={handleBlur('password')}
                      secureTextEntry
                      returnKeyType="done"
                    />
                    {touched.password && errors.password && (
                      <Text style={AuthStyle.error}>{errors.password}</Text>
                    )}

                    <TouchableOpacity>
                      <Text style={AuthStyle.forgot}>Forgot Password</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={AuthStyle.button} onPress={handleSubmit}>
                      <Text style={AuthStyle.buttonText}>Login</Text>
                    </TouchableOpacity>

                    <View style={AuthStyle.iconContainer}>
                      <TouchableOpacity style={AuthStyle.iconCircle}>
                        <Icons name="apple" size={22} color="#fff" />
                      </TouchableOpacity>
                      <TouchableOpacity style={AuthStyle.iconCircle}>
                        <Icons name="google" size={22} color="#fff" />
                      </TouchableOpacity>
                    </View>
                  </>
                )}
              </Formik>
            </View>
          </View>
        </View>
      </ImageBackground>
    </TouchableWithoutFeedback>
  );
}
