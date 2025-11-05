import React from 'react';
import OtpVerificationView from '../../views/OtpVerificationView';
import useOtpVerificationViewModel from '../../viewmodels/useOtpVerificationViewModel';

const OTPVerification = ({route}) => {
  const {functions, states} = useOtpVerificationViewModel({route});
  const {onPressVerify, onFillCode, onPressResend} = functions;
  const {loading, code} = states;
  return (
    <OtpVerificationView
      onFillCode={onFillCode}
      loading={loading}
      code={code}
      onPressResend={onPressResend}
      onPressVerify={onPressVerify}
    />
  );
};
export default OTPVerification;
