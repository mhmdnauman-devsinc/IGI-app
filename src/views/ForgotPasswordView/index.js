import React from 'react';
import {Button, InputField, InterBold, InterRegular} from '../../components';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Image, View} from 'react-native';
import {images} from '../../assets';
import styles from './styles';

const ForgotPasswordView = ({
  onPressForgotPassword,
  onChangeText,
  email,
  loading,
}) => {
  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.paddingBottom}
        enableOnAndroid
        showsVerticalScrollIndicator={false}>
        <Image
          style={styles.forgotPasswordImage}
          source={images.forgotPassword}
        />
        <InterBold style={styles.heading} name={'Forgot Password?'} />
        <InterRegular
          style={styles.description}
          name={
            "Don't worry! It occurs. Please enter the \n email address linked with your account."
          }
        />
        <InputField
          value={email}
          onChangeText={onChangeText}
          keyboardType={'email-address'}
          label={'Email Address'}
          returnKeyType="send"
          onSubmitEditing={onPressForgotPassword}
          placeholder={'Enter email address or contact number'}
        />
        <Button
          loading={loading}
          onPress={onPressForgotPassword}
          name="Forgot Password"
        />
      </KeyboardAwareScrollView>
    </View>
  );
};
export default ForgotPasswordView;
