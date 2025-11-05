import React from 'react';
import {
  Button,
  InputField,
  InterBold,
  InterMedium,
  InterSemiBold,
} from '../../components';
import styles from './styles';
import {Image, TouchableOpacity, View} from 'react-native';
import {images} from '../../assets';
import {COLORS} from '../../utils';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const SignupView = ({
  onPressSignup,
  emailRef,
  contactRef,
  onSubmitEmail,
  onSubmitCnic,
  onChangeText,
  onPressLoginNow,
  loading,
  apiData,
}) => {
  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        enableOnAndroid
        showsVerticalScrollIndicator={false}>
        <Image style={styles.signupImage} source={images.signup} />
        <InterBold
          style={styles.signupText}
          name={'Signup If you don’t\n have an account!'}
        />
        <InputField
          value={apiData?.cnic}
          keyboardType={'number-pad'}
          label={'CNIC Number'}
          onChangeText={text => onChangeText('cnic', text)}
          placeholder={'Enter CNIC Number'}
          mask={[
            /\d/,
            /\d/,
            /\d/,
            /\d/,
            /\d/,
            '-',
            /\d/,
            /\d/,
            /\d/,
            /\d/,
            /\d/,
            /\d/,
            /\d/,
            '-',
            /\d/,
          ]}
          onSubmitEditing={onSubmitCnic}
          returnKeyType="next"
        />
        <InputField
          value={apiData?.email}
          ref={emailRef}
          onChangeText={text => onChangeText('email', text)}
          keyboardType={'email-address'}
          label={'Email Address'}
          placeholder={'Enter Email Address'}
          onSubmitEditing={onSubmitEmail}
          returnKeyType="next"
        />
        <InputField
          value={apiData?.contactNumber}
          ref={contactRef}
          onChangeText={text => onChangeText('contactNumber', text)}
          keyboardType={'phone-pad'}
          label={'Contact Number'}
          returnKeyType="send"
          onSubmitEditing={onPressSignup}
          placeholder={'Enter Contact Number'}
        />
        <Button loading={loading} onPress={onPressSignup} name={'Sign Up'} />
        <TouchableOpacity onPress={onPressLoginNow} style={styles.row}>
          <InterMedium
            style={styles.loginText}
            name={'Already have an account? '.toUpperCase()}
          />
          <InterSemiBold
            style={[
              styles.loginText,
              {color: COLORS.red, textDecorationLine: 'underline'},
            ]}
            name={'Login Now'.toUpperCase()}
          />
        </TouchableOpacity>
      </KeyboardAwareScrollView>
    </View>
  );
};
export default SignupView;
