import React from 'react';
import {Button, InterBold, InterRegular} from '../../components';
import styles from './styles';
import {OtpInput} from 'react-native-otp-entry';
import {View, TouchableOpacity} from 'react-native';
const OtpVerificationView = ({
  onPressVerify,
  onFillCode,
  loading,
  onPressResend,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.flexView}>
        <InterBold style={styles.heading} name={'OTP Verification'} />
        <InterRegular
          style={styles.subHeading}
          name={
            'Enter the verification code we just sent on your \nemail address.'
          }
        />
        <OtpInput
          numberOfDigits={4}
          focusColor="green"
          onFilled={onFillCode}
          focusStickBlinkingDuration={500}
          theme={{
            containerStyle: styles.otpContainer,
            pinCodeContainerStyle: styles.pinCodeContainer,
            pinCodeTextStyle: styles.pinCodeText,
            focusedPinCodeContainerStyle: styles.focusedInputStyle,
          }}
        />
        <Button loading={loading} onPress={onPressVerify} name={'Verify'} />
      </View>
      <TouchableOpacity onPress={onPressResend} style={styles.row}>
        <InterRegular
          style={styles.didntReceive}
          name={'Didn’t received code? '.toUpperCase()}
        />
        <InterBold style={styles.resendCode} name={'RESEND'} />
      </TouchableOpacity>
    </View>
  );
};

export default OtpVerificationView;
