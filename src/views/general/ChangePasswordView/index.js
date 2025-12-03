import React from 'react';
import {View, TouchableOpacity, ScrollView} from 'react-native';
import {
  InterBold,
  InterRegular,
  InputField,
  Button,
  AuthHeader,
} from '../../../components';
import styles from './styles';

const ChangePasswordView = ({
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  loading,
  showPassword,
  setShowPassword,
  showConfirmPassword,
  setShowConfirmPassword,
  handleChangePassword,
  handleBackToLogin,
}) => {
  return (
    <View style={styles.container}>
      <AuthHeader />
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.content}>
          <InterBold style={styles.title} name={'Reset Your Password'} />
          <InterRegular
            style={styles.subtitle}
            name={'Create a new password for your account'}
          />

          <View style={styles.formContainer}>
            <InterRegular style={styles.fieldLabel} name={'Password'} />
            <InputField
              placeholder="Enter New Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />

            <InterRegular style={styles.fieldLabel} name={'Confirm Password'} />
            <InputField
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
            />
          </View>

          <View style={styles.bottomSection}>
            <Button
              name="Change Password"
              onPress={handleChangePassword}
              loading={loading}
              containerStyle={styles.changePasswordButton}
            />

            <TouchableOpacity onPress={handleBackToLogin}>
              <InterRegular style={styles.backText} name={'Back to Login'} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ChangePasswordView;