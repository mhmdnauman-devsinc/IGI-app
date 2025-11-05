import React from 'react';
import {
  Button,
  InputField,
  InterBold,
  InterRegular,
  InterSemiBold,
} from '../../components';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Image, TouchableOpacity, View} from 'react-native';
import {images} from '../../assets';
import styles from './styles';
import {COLORS, vh, vw} from '../../utils';

const LoginView = ({
  onPressSignup,
  onPressForogotPassword,
  onPressLogin,
  passwordRef,
  onSubmitEmail,
  apiData,
  loading,
  onChangeText,
  onPressToucdId,
  onPressPurchase,
}) => {
  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.paddingBottom}
        showsVerticalScrollIndicator={false}
        enableOnAndroid>
        <Image style={styles.login} source={images.logo} />
        <InterBold
          style={styles.heading}
          name={'Please login \n to your account!'}
        />
        <InputField
          value={apiData?.userName?.value}
          placeholder={'CNIC / Email / Phone Number'}
          label={'Login with'}
          returnKeyType="next"
          onChangeText={text => onChangeText('userName', text)}
          onSubmitEditing={onSubmitEmail}
        />
        <InputField
          ref={passwordRef}
          value={apiData?.password?.value}
          secureTextEntry
          returnKeyType="send"
          placeholder={'Enter Password'}
          onChangeText={text => onChangeText('password', text)}
          label={'Password'}
          onSubmitEditing={onPressLogin}
        />
        <View
          style={[
            styles.row,
            {justifyContent: 'center', marginBottom: vh * 2},
          ]}>
          <TouchableOpacity
            onPress={onPressToucdId}
            style={styles.biometricContainer}>
            <Image style={styles.biomertricIcon} source={images.touchId} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={onPressForogotPassword}>
          <InterBold
            style={styles.forgotText}
            name={'Forgot your password?'.toUpperCase()}
          />
        </TouchableOpacity>
        <Button loading={loading} onPress={onPressLogin} name={'Login'} />
        <TouchableOpacity onPress={onPressSignup} style={styles.row}>
          <InterRegular
            style={styles.dontHave}
            name="Don’t have an Account? "
          />
          <InterSemiBold
            style={[
              styles.signup,
              {
                color: COLORS.red,
                textDecorationLine: 'underline',
                textTransform: 'uppercase',
              },
            ]}
            name={'Sign up'}
          />
        </TouchableOpacity>
      </KeyboardAwareScrollView>
      <TouchableOpacity onPress={onPressPurchase} style={styles.row}>
        <InterRegular style={styles.dontHave} name="Purchase New Policy " />
        <InterSemiBold
          style={[
            styles.signup,
            {
              color: COLORS.red,
              textDecorationLine: 'underline',
              textTransform: 'uppercase',
            },
          ]}
          name={'Click Here'}
        />
      </TouchableOpacity>
    </View>
  );
};
export default LoginView;
