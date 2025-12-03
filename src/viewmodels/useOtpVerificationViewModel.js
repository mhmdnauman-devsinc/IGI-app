import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {Toast, getMessage} from '../api/APIHelpers';
import {post, postWithToken} from '../api/fetchHelpers';
import {endpoints} from '../api/config';

const useOtpVerificationViewModel = ({route}) => {
  const {email, type, token} = route?.params || {};
  console.log('OTP Verification - Received token:', token);
  const navigation = useNavigation();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const onPressVerify = async () => {
    try {
      if (code?.length !== 4) {
        throw new Error('Please Enter Code');
      }
      setLoading(true);
      console.log('Sending OTP verification with token:', token);
      const res = await postWithToken(endpoints.auth.verifyOtp, code, false, undefined, token);
      if (res?.success) {
        navigation.replace('CreatePassword', {email});
      }
    } catch (e) {
      setCode('');
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const onPressResend = async () => {
    try {
      const res = await post(
        endpoints.auth.resendOtp,
        {
          Email: email,
          Type: type,
        },
        false,
      );
      if (res?.success) {
        Toast.success('OTP Resent Successfully!');
      }
    } catch (e) {
      Toast.error(getMessage(e));
    }
  };

  const onFillCode = code => setCode(code);

  return {
    functions: {
      onFillCode,
      onPressVerify,
      onPressResend,
    },
    states: {
      code,
      loading,
    },
  };
};
export default useOtpVerificationViewModel;
