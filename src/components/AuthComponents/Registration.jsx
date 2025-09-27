import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Image,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AuthStyle } from '../../styles/globalStyle';
import { Formik } from 'formik';
import * as Yup from 'yup';
import colors from '../../styles/color';

const RegisterSchema = Yup.object().shape({
  firstName: Yup.string().required('First Name is required'),
  lastName: Yup.string().required('Last Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  mobile: Yup.string()
    .matches(/^\d{10}$/, 'Mobile must be 10 digits')
    .required('Mobile is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm your password'),
});

export default function Register() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require('../../assets/images/fitness-bg.png')}
      style={AuthStyle.background}
      imageStyle={{ resizeMode: 'cover' }}
    >
      <View style={AuthStyle.overlay}>
        {/* Top Bar */}
        <View style={AuthStyle.topBar}>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={AuthStyle.topText}>Login</Text>
          </TouchableOpacity>
        </View>

        <View style={AuthStyle.centeredFormView}>
          <Text style={AuthStyle.welcomeText}>
            LET’S GET <Text style={AuthStyle.highlightText}>STARTED</Text>
          </Text>

          <Formik
            initialValues={{
              firstName: '',
              lastName: '',
              email: '',
              mobile: '',
              password: '',
              confirmPassword: '',
            }}
            validationSchema={RegisterSchema}
            onSubmit={values => {
              console.log('Register Data:', values);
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
                  placeholder="First Name"
                  style={AuthStyle.input}
                  onChangeText={handleChange('firstName')}
                  onBlur={handleBlur('firstName')}
                  value={values.firstName}
                  placeholderTextColor={colors.MinorText}
                />
                {touched.firstName && errors.firstName && (
                  <Text style={AuthStyle.error}>{errors.firstName}</Text>
                )}

                <TextInput
                  placeholder="Last Name"
                  style={AuthStyle.input}
                  onChangeText={handleChange('lastName')}
                  onBlur={handleBlur('lastName')}
                  value={values.lastName}
                  placeholderTextColor={colors.MinorText}
                />
                {touched.lastName && errors.lastName && (
                  <Text style={AuthStyle.error}>{errors.lastName}</Text>
                )}

                <TextInput
                  placeholder="Email"
                  style={AuthStyle.input}
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  value={values.email}
                  keyboardType="email-address"
                  placeholderTextColor={colors.MinorText}
                />
                {touched.email && errors.email && (
                  <Text style={AuthStyle.error}>{errors.email}</Text>
                )}

                <TextInput
                  placeholder="Mobile"
                  style={AuthStyle.input}
                  onChangeText={handleChange('mobile')}
                  onBlur={handleBlur('mobile')}
                  value={values.mobile}
                  keyboardType="numeric"
                  placeholderTextColor={colors.MinorText}
                />
                {touched.mobile && errors.mobile && (
                  <Text style={AuthStyle.error}>{errors.mobile}</Text>
                )}

                <TextInput
                  placeholder="Password"
                  style={AuthStyle.input}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  value={values.password}
                  secureTextEntry
                  placeholderTextColor={colors.MinorText}
                />
                {touched.password && errors.password && (
                  <Text style={AuthStyle.error}>{errors.password}</Text>
                )}

                <TextInput
                  placeholder="Confirm Password"
                  style={AuthStyle.input}
                  onChangeText={handleChange('confirmPassword')}
                  onBlur={handleBlur('confirmPassword')}
                  value={values.confirmPassword}
                  secureTextEntry
                  placeholderTextColor={colors.MinorText}
                />
                {touched.confirmPassword && errors.confirmPassword && (
                  <Text style={AuthStyle.error}>{errors.confirmPassword}</Text>
                )}

                <TouchableOpacity
                  style={AuthStyle.button}
                  onPress={handleSubmit}
                >
                  <Text style={AuthStyle.buttonText}>Sign Up</Text>
                </TouchableOpacity>
              </>
            )}
          </Formik>
        </View>
      </View>
    </ImageBackground>
  );
}
