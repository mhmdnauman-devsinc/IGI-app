import React from 'react';
import {View, TouchableOpacity, ScrollView} from 'react-native';
import {
  InterBold,
  InterRegular,
  InputField,
  Button,
  AuthHeader,
} from '../../../components';
import ForgotPasswordModal from '../../../components/modals/ForgotPasswordModal';
import styles from './styles';

const LoginView = ({
  email,
  setEmail,
  password,
  setPassword,
  loading,
  showPassword,
  setShowPassword,
  showForgotPasswordModal,
  setShowForgotPasswordModal,
  handleLogin,
  handleForgotPassword,
  handleSignup,
  navigation,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <AuthHeader />
        <View style={styles.content}>
          <InterBold style={styles.title} name={'Welcome Back'} />
          <InterRegular
            style={styles.subtitle}
            name={'Login to access your account'}
          />

          <View style={styles.formContainer}>
            <InterRegular style={styles.fieldLabel} name={'Email / CNIC'} />
            <InputField
              placeholder="Enter Email or CNIC"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <InterRegular style={styles.fieldLabel} name={'Password'} />
            <InputField
              placeholder="Enter Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />

            <TouchableOpacity onPress={handleForgotPassword}>
              <InterRegular
                style={styles.forgotText}
                name={'Forgot Password?'}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.bottomSection}>
            <Button
              name="Sign In"
              onPress={handleLogin}
              loading={loading}
              containerStyle={styles.loginButton}
            />

            <View style={styles.signupContainer}>
              <InterRegular
                style={styles.signupText}
                name={"Don't have an account? "}
              />
              <TouchableOpacity onPress={handleSignup}>
                <InterBold style={styles.signupLink} name={'Sign Up'} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      <ForgotPasswordModal
        visible={showForgotPasswordModal}
        onClose={() => setShowForgotPasswordModal(false)}
        onVerified={({userId}) => {
          setShowForgotPasswordModal(false);
          if (userId) {
            navigation.navigate('GeneralChangePassword', {userId});
          }
        }}
      />
    </View>
  );
};

export default LoginView;
