import React from 'react';
import {Modal, StyleSheet, View} from 'react-native';
import {COLORS, vh, vw} from '../../../utils';
import {Button, InterBold, InterRegular} from '../../../components';
const TermsAndConditionsModal = ({visible, onPressClose}) => {
  return (
    <Modal
      onRequestClose={onPressClose}
      transparent
      statusBarTranslucent
      visible={visible}>
      <View style={styles.container}>
        <View style={styles.subContainer}>
          <InterBold style={styles.heading} name={'Terms & Conditions'} />
          <InterRegular
            style={styles.pointsText}
            name="1. Transfers will take effect on the first unit allocation date after processing of the request."
          />
          <InterRegular
            style={styles.pointsText}
            name="2. A Transfer fee of will be imposed on each subsequent transfer. (as per policy terms conditions)."
          />
          <InterRegular
            style={styles.pointsText}
            name="3. The amount of the transfer request is in percentages, the amount to be transferred must be shown in precentages multiples of 10%."
          />
          <InterRegular
            style={styles.pointsText}
            name="4. The Company reserves the right to reject the transfer if the requested Sub account is not available"
          />
          <Button
            containerStyle={styles.button}
            onPress={onPressClose}
            name={'Close'}
          />
        </View>
      </View>
    </Modal>
  );
};
export default TermsAndConditionsModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.pureBlack + '88',
    justifyContent: 'center',
    alignItems: 'center',
  },
  subContainer: {
    width: '85%',
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
    borderRadius: vw * 3,
    paddingHorizontal: vw * 3,
  },
  pointsText: {
    color: COLORS.black,
    fontSize: vw * 3.5,
    textAlign: 'left',
    marginVertical: vh,
  },
  heading: {
    textAlign: 'left',
    fontSize: vw * 4.5,
    marginVertical: vh,
  },
  button: {
    height: vh * 5.5,
  },
});
