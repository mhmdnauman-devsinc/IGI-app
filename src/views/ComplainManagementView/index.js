import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {Button, InputField, SuccessModal} from '../../components';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const ComplainManagmentView = ({
  showModal,
  handleModalVisibliy,
  onChangeValue,
  loading,
  onPressSubmitComplain,
  apiData,
}) => {
  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        enableOnAndroid>
        <InputField
          maxLength={100}
          value={apiData?.firstName?.value}
          onChangeText={text => onChangeValue('firstName', text)}
          label={'First Name *'}
          placeholder={'Enter First Name'}
        />
        <InputField
          maxLength={100}
          value={apiData?.lastName?.value}
          onChangeText={text => onChangeValue('lastName', text)}
          label={'Last Name *'}
          placeholder={'Enter Last Name'}
        />
        {/* <InputField
          maxLength={100}
          value={apiData?.policyNumber?.value}
          onChangeText={text => onChangeValue('policyNumber', text)}
          label={'Policy Number *'}
          placeholder={'Enter Policy Number'}
        /> */}
        <InputField
          maxLength={100}
          value={apiData?.emailAddress?.value}
          onChangeText={text => onChangeValue('emailAddress', text)}
          label={'Email Address *'}
          keyboardType="email-address"
          placeholder={'Enter Email Address'}
        />
        <InputField
          value={apiData?.contactNumber?.value}
          onChangeText={text => onChangeValue('contactNumber', text)}
          label={'Contact Number *'}
          keyboardType="phone-pad"
          placeholder={'Enter Contact Number'}
          mask={[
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
          ]}
        />
        <InputField
          value={apiData?.cnicNumber?.value}
          onChangeText={text => onChangeValue('cnicNumber', text)}
          label={'CNIC Number *'}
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
          keyboardType="number-pad"
          placeholder={'Enter CNIC Number'}
        />
        <InputField
          maxLength={100}
          value={apiData?.complaintRelatedTo?.value}
          onChangeText={text => onChangeValue('complaintRelatedTo', text)}
          label={'Complaint Related To *'}
          placeholder={'Complaint'}
        />
        <InputField
          maxLength={200}
          value={apiData?.complaintDescription?.value}
          onChangeText={text => onChangeValue('complaintDescription', text)}
          multiline
          containerStyle={styles.multilineInput}
          label={'Complaint Description *'}
          placeholder={
            'Policy issues: delayed claims, unclear terms, communication issues. Seeking resolution for fair coverage and clarity.'
          }
        />
        <Button
          loading={loading}
          onPress={onPressSubmitComplain}
          name="Submit Complain"
        />
        <SuccessModal
          onRequestClose={() => handleModalVisibliy(false)}
          message={'Your complaint has been lodged \n successfully.'}
          visible={showModal}
        />
      </KeyboardAwareScrollView>
    </View>
  );
};
export default ComplainManagmentView;
