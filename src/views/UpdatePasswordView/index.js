import React from 'react';
import {Button, InputField, InterBold, InterRegular} from '../../components';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Image, View} from 'react-native';
import {images} from '../../assets';
import styles from './styles';

const UpdatePasswordView = ({
  onPressCreatePassword,
  onChangeText,
  loading,
  apiData,
}) => {
  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.padding}
        showsVerticalScrollIndicator={false}
        enableOnAndroid>
        <Image style={styles.passwordImage} source={images.createPassword} />
        <InterBold style={styles.createPassword} name={'Create New Password'} />
        <InterRegular
          style={styles.subHeading}
          name={
            'Your new password must be unique from \n those previously used.'
          }
        />
        <InputField
          value={apiData?.oldPassword?.value}
          secureTextEntry
          onChangeText={text => onChangeText('oldPassword', text)}
          placeholder={'Enter Old Password'}
          label={'Old Password'}
          maxLength={16}
        />
        <InputField
          value={apiData?.newPassword?.value}
          secureTextEntry
          onChangeText={text => onChangeText('newPassword', text)}
          placeholder={'Enter New Password'}
          label={'New Password'}
          maxLength={16}
        />
        <InputField
          value={apiData?.confirmPassword?.value}
          secureTextEntry
          onChangeText={text => onChangeText('confirmPassword', text)}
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

export default UpdatePasswordView;
