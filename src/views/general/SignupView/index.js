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

const SignupView = ({
  fullName,
  setFullName,
  cnicNumber,
  setCnicNumber,
  mobileNumber,
  setMobileNumber,
  email,
  setEmail,
  password,
  setPassword,
  loading,
  showPassword,
  setShowPassword,
  handleSignup,
  handleLogin,
  otpModalVisible,
  otpIdentifier,
  otpUserId,
  otpInitialCode,
  handleOtpVerified,
  handleCloseOtpModal,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <AuthHeader />
        <View style={styles.content}>
          <InterBold style={styles.title} name={'Create Account'} />
          <InterRegular
            style={styles.subtitle}
            name={'Sign up to get started'}
          />

          <View style={styles.formContainer}>
            <InterRegular style={styles.fieldLabel} name={'Full Name'} />
            <InputField
              placeholder="Enter Full Name"
              value={fullName}
              onChangeText={setFullName}
            />

            <InterRegular style={styles.fieldLabel} name={'CNIC Number'} />
            <InputField
              placeholder="Enter CNIC Number"
              value={cnicNumber}
              onChangeText={setCnicNumber}
              keyboardType="numeric"
            />

            <InterRegular style={styles.fieldLabel} name={'Mobile Number'} />
            <InputField
              placeholder="Enter Mobile Number"
              value={mobileNumber}
              onChangeText={setMobileNumber}
              keyboardType="phone-pad"
            />

            <InterRegular style={styles.fieldLabel} name={'Email Address'} />
            <InputField
              placeholder="Enter Email Address"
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
          </View>

          <View>
            <Button
              name="Sign Up"
              onPress={handleSignup}
              loading={loading}
              containerStyle={styles.signupButton}
            />

            <View style={styles.loginContainer}>
              <InterRegular
                style={styles.loginText}
                name={'Already have an account? '}
              />
              <TouchableOpacity onPress={handleLogin}>
                <InterBold style={styles.loginLink} name={'Sign In'} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      <ForgotPasswordModal
        visible={otpModalVisible}
        onClose={handleCloseOtpModal}
        onVerified={handleOtpVerified}
        mode="signup"
        initialIdentifier={otpIdentifier}
        initialUserId={otpUserId}
        initialOtp={otpInitialCode}
      />
    </View>
  );
};

export default SignupView;
