import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {Button, InputField, InterRegular, SuccessModal} from '../../components';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {COLORS} from '../../utils';
import {icons} from '../../assets';

const MaturityProcessView = ({
  agreed,
  onPressCheckBox,
  handleModalVisibliy,
  showModal,
}) => {
  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        enableOnAndroid
        showsVerticalScrollIndicator={false}>
        <InputField disabled label={'Policy Number'} placeholder={'P01001'} />
        <InputField
          disabled
          label={'Owner Name'}
          placeholder={'Muhammad Junaid Tahir'}
        />
        <InputField label={'Address Line 1'} placeholder={'Enter Address'} />
        <InputField label={'Address Line 2'} placeholder={'Enter Address'} />
        <InputField
          label={'Mobile Number'}
          placeholder={'Enter Mobile Number'}
        />
        <View style={styles.row}>
          <TouchableOpacity
            onPress={onPressCheckBox}
            style={[
              styles.checkBoxView,
              agreed && {backgroundColor: COLORS.buttonColor},
            ]}>
            {agreed && <Image style={styles.tickIcon} source={icons.tick} />}
          </TouchableOpacity>
          <InterRegular
            style={styles.agreeText}
            name={
              'I do hereby declare that I am Non-Muslim and \n according to my faith, I am not obliged to pay zakat.'
            }
          />
        </View>
        <Button
          onPress={() => handleModalVisibliy(true)}
          containerStyle={styles.button}
          name={'Submit'}
        />
        <SuccessModal
          message={
            'Your maturity process change request has been \n submitted successfully.'
          }
          onRequestClose={() => handleModalVisibliy(false)}
          onPressContinue={() => handleModalVisibliy(false)}
          visible={showModal}
        />
      </KeyboardAwareScrollView>
    </View>
  );
};
export default MaturityProcessView;
