import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {Toast, getMessage} from '../api/APIHelpers';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {validateEmail} from '../utils';

const useForgotPasswrodViewModel = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const onChangeText = text => setEmail(text);

  const navigation = useNavigation();
  const onPressForgotPassword = async () => {
    try {
      if (!email) {
        throw new Error('Please Enter Email Address');
      }
      if (!validateEmail(email)) {
        throw new Error('Please Enter a valid email address');
      }
      setLoading(true);
      const response = await post(endpoints.auth.forgotPassword, {}, false, {
        Email: email,
      });
      const token = response?.data?.token;
      console.log('Forgot Password Response:', response);
      console.log('Extracted Token:', token);
      navigation.replace('OtpVerification', {email, type: 2, token});
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };
  return {
    functions: {
      onPressForgotPassword,
      onChangeText,
    },
    states: {
      email,
      loading,
    },
  };
};
export default useForgotPasswrodViewModel;
