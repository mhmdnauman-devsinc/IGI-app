import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {Button, SuccessModal, ValuePicker} from '../../components';

const RenewalNoticeView = ({
  data,
  onSetValue,
  formValues,
  showModal,
  datesData,
  handleModalVisibility,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <ValuePicker
          label={'Select Service Request'}
          array={data}
          value={formValues?.serviceRequest}
          onPressValue={value => onSetValue('serviceRequest', value?.name)}
          placeholder={'Renewal Notice Request'}
        />
        <ValuePicker
          label={'Select Policy'}
          array={datesData}
          value={formValues?.date}
          onPressValue={value => onSetValue('date', value?.name)}
          placeholder={'-- Select Policy --'}
        />
      </View>
      <Button
        onPress={() => handleModalVisibility(true)}
        name={'Submit Request'}
      />
      <SuccessModal
        message="Your change request has been submitted successfully.."
        onRequestClose={() => handleModalVisibility(false)}
        visible={showModal}
      />
    </View>
  );
};
export default RenewalNoticeView;
