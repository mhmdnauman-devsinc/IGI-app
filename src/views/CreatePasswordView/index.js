import React from 'react';
import {Button, InputField, InterBold, InterRegular} from '../../components';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Image, View} from 'react-native';
import {images} from '../../assets';
import styles from './styles';

const CreatePasswordView = ({
  onPressCreatePassword,
  setConfirmPassword,
  setNewPassword,
  loading,
}) => {
  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.paddingBottom}
        enableOnAndroid>
        <Image style={styles.passwordImage} source={images.createPassword} />
        <InterBold style={styles.createPassword} name={'Create new password'} />
        <InterRegular
          style={styles.subHeading}
          name={
            'Your new password must be unique from \n those previously used.'
          }
        />
        <InputField
          onChangeText={setNewPassword}
          secureTextEntry
          placeholder={'Enter New Password'}
          label={'New Password'}
          maxLength={16}
        />
        <InputField
          onChangeText={setConfirmPassword}
          secureTextEntry
          placeholder={'Confirm New Password'}
          label={'Confirm Password'}
          maxLength={16}
        />
        <View style={styles.row}>
          <View style={styles.bulletView} />
          <InterRegular
            style={styles.pointsText}
            name={
              'Minimum length of 8 characters, including upper and \n lower-case letters, digits, and punctuation.'
            }
          />
        </View>
        <View style={styles.row}>
          <View style={styles.bulletView} />
          <InterRegular
            style={styles.pointsText}
            name={`Digits, and punctuation(e.g., !@#$%^&*()_+|~-=){} \n[]:";'<>?,./`}
          />
        </View>
        <View style={styles.row}>
          <View style={styles.bulletView} />
          <InterRegular
            style={styles.pointsText}
            name={'Case sensitivity is mandatory.'}
          />
        </View>
        <Button
          loading={loading}
          onPress={onPressCreatePassword}
          name={'Create Password'}
        />
      </KeyboardAwareScrollView>
    </View>
  );
};

export default CreatePasswordView;
