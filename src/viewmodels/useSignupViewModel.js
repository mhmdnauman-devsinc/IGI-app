import {useNavigation} from '@react-navigation/native';
import {useRef, useState} from 'react';
import {Toast, getMessage} from '../api/APIHelpers';
import {validateEmptyObject} from '../utils';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';

const useSignupViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [apiData, setApiData] = useState({
    cnic: '',
    email: '',
    contactNumber: '',
  });
  const emailRef = useRef(null);
  const contactRef = useRef(null);

  const navigation = useNavigation();
  const onPressSignup = async () => {
    try {
      const prepareApiData = validateEmptyObject(apiData);
      setLoading(true);
      let res = await post(endpoints.auth.signup, prepareApiData, false);
      if (res?.success) {
        navigation.replace('OtpVerification', {
          email: prepareApiData?.email,
          type: 1,
        });
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const onChangeText = (keyName, value) =>
    setApiData({...apiData, [keyName]: value});

  const onSubmitCnic = () => emailRef.current.focus();
  const onSubmitEmail = () => contactRef.current.focus();
  const onPressLoginNow = () => navigation.navigate('Login');

  return {
    functions: {
      onPressSignup,
      onSubmitCnic,
      onSubmitEmail,
      onChangeText,
      onPressLoginNow,
    },
    refs: {
      emailRef,
      contactRef,
    },
    state: {
      apiData,
      loading,
    },
  };
};
export default useSignupViewModel;
