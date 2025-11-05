import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {Button, InputField, SuccessModal, ValuePicker} from '../../components';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
const BookAppointmentView = ({
  data,
  onSetValue,
  apiData,
  showModal,
  onPressContinue,
  handleModalVisibility,
  onPressBook,
  loading,
}) => {
  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      style={styles.container}>
      <View style={styles.subContainer}>
        <ValuePicker
          label={'Mode of Appointment *'}
          array={data}
          value={apiData?.appointmentMode?.name}
          onPressValue={value => onSetValue('appointmentMode', value)}
          placeholder={'-- Select Mode of Appointment --'}
        />
        <InputField
          value={apiData?.appointmentPurpose}
          multiline
          containerStyle={styles.muiltiLineContainer}
          label={'Purpose of Appointment *'}
          onChangeText={text => onSetValue('appointmentPurpose', text)}
          placeholder={'Enter Purpose of Appointment'}
        />
      </View>
      <Button
        loading={loading}
        onPress={() => onPressBook()}
        name={'Book an Appointment'}
      />
      <SuccessModal
        onPressContinue={onPressContinue}
        message="Your appointment has been successfully booked.Our representative will contact you within 24 Hours."
        onRequestClose={() => handleModalVisibility(false)}
        visible={showModal}
      />
    </KeyboardAwareScrollView>
  );
};
export default BookAppointmentView;
