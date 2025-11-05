/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {TextInput, TouchableOpacity, View} from 'react-native';
import styles from '../styles';
import {
  Button,
  InputField,
  InterMedium,
  InterRegular,
  InterSemiBold,
} from '../../../components';
import {COLORS} from '../../../utils';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const OwnerInfo = ({
  onChangeText,
  ownerDetails,
  onPressButton,
  onPressBack,
}) => {
  return (
    <KeyboardAwareScrollView
      enableOnAndroid
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.padding}
      style={styles.container}>
      <InterSemiBold
        style={[styles.compHeading, styles.topSpace]}
        name={'Owner Information'}
      />
      <InterMedium
        style={styles.rangeLines}
        name="Please provide your personal details"
      />

      <View style={styles.planContainer}>
        <InterSemiBold style={styles.text} name="Employment Status" />
        <View style={[styles.simpleRow, styles.btnRow]}>
          <TouchableOpacity
            onPress={() => onChangeText('employmentStatus', 'Salaried Person')}
            activeOpacity={0.8}
            style={[
              styles.button,
              ownerDetails?.employmentStatus === 'Salaried Person' && {
                backgroundColor: COLORS.btn2Color,
                borderWidth: 0,
              },
            ]}>
            <InterMedium
              style={[
                styles.btnText,
                ownerDetails?.employmentStatus === 'Salaried Person' && {
                  color: COLORS.white,
                },
              ]}
              name="Salaried Person"
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => onChangeText('employmentStatus', 'Business Owner')}
            activeOpacity={0.8}
            style={[
              styles.button,
              ownerDetails?.employmentStatus === 'Business Owner' && {
                backgroundColor: COLORS.btn2Color,
                borderWidth: 0,
              },
            ]}>
            <InterMedium
              style={[
                styles.btnText,
                ownerDetails?.employmentStatus === 'Business Owner' && {
                  color: COLORS.white,
                },
              ]}
              name="Business Owner"
            />
          </TouchableOpacity>
        </View>
        <InterMedium style={styles.salaryText} name="Annual Income" />
        <View style={styles.inputWrapper}>
          <View style={styles.leftLabel}>
            <InterRegular style={styles.rangeLines} name="PKR" />
          </View>
          <TextInput
            value={ownerDetails?.netSalary || ''}
            onChangeText={value => onChangeText('netSalary', value)}
            placeholder="Enter amount"
            placeholderTextColor={COLORS.placeholderColor}
            keyboardType="numeric"
            style={styles.inputField}
          />
        </View>
      </View>

      <View style={styles.planContainer}>
        <InterSemiBold
          style={styles.personalInfo}
          name="Personal Information"
        />
        <InputField
          maxLength={100}
          value={ownerDetails?.fullName || ''}
          onChangeText={value => onChangeText('fullName', value)}
          label={'Full Name'}
          placeholder={'Enter your full Name'}
        />
        <InputField
          maxLength={2}
          label={'Age'}
          value={ownerDetails?.age || ''}
          onChangeText={value => onChangeText('age', value)}
          placeholder={'Enter your age'}
        />
        <InputField
          maxLength={14}
          label={'Phone Number'}
          value={ownerDetails?.phoneNumber || ''}
          onChangeText={value => onChangeText('phoneNumber', value)}
          placeholder={'Enter your phone number'}
        />
        <InputField
          maxLength={100}
          label={'Email Address'}
          value={ownerDetails?.emailAddress || ''}
          onChangeText={value => onChangeText('emailAddress', value)}
          placeholder={'Enter your email address'}
        />
        <InputField
          maxLength={40}
          label={'City'}
          value={ownerDetails?.city || ''}
          onChangeText={value => onChangeText('city', value)}
          placeholder={'Enter city name'}
        />
        <InputField
          maxLength={40}
          label={'Province'}
          value={ownerDetails?.province || ''}
          onChangeText={value => onChangeText('province', value)}
          placeholder={'Enter Province'}
        />
        <InputField
          maxLength={150}
          label={'Address'}
          multiline
          value={ownerDetails?.address || ''}
          onChangeText={value => onChangeText('address', value)}
          placeholder={'Enter address'}
          containerStyle={styles.inputContainer}
        />
      </View>
      <View style={styles.paddingButton}>
        <Button onPress={onPressButton} name={'Next'} />
        <Button
          onPress={onPressBack}
          name={'Back'}
          containerStyle={styles.backBtn}
          textStyle={{color: COLORS.grayish}}
        />
      </View>
    </KeyboardAwareScrollView>
  );
};

export default OwnerInfo;
