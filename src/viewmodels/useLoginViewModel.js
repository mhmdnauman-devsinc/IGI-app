import {useNavigation} from '@react-navigation/native';
import {useRef, useState} from 'react';
import {Toast, getMessage} from '../api/APIHelpers';
import {validateEmptyObject} from '../utils';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {useDispatch, useSelector} from 'react-redux';
import {setToken, setUser} from '../redux/authSlice';
import {setPolicy, setSelectedPolicyObject} from '../redux/generalSlice';
import ReactNativeBiometrics from 'react-native-biometrics';
import {getToken} from '../utils/firebease';
const useLoginViewModel = () => {
  const {biometric} = useSelector(state => state.auth);
  const [apiData, setApiData] = useState({
    userName: {
      label: 'CNIC/Email/Phone Number',
      value: '',
    },
    password: {
      label: 'Password',
      value: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const onChangeText = (fieldName, value) => {
    setApiData({
      ...apiData,
      [fieldName]: {...apiData[fieldName], value: value},
    });
  };
  const passwordRef = useRef(null);
  const navigation = useNavigation();
  const onPressSignup = () => navigation.navigate('Signup');

  const onPressLogin = async () => {
    try {
      setLoading(true);
      let unRefrenceObject = JSON.parse(JSON.stringify(apiData));
      const preparedApiData = validateEmptyObject(unRefrenceObject);
      let deviceToken = getToken();
      if (deviceToken) {
        preparedApiData.deviceToken = deviceToken;
      }
      const res = await post(endpoints.auth.login, preparedApiData, false);
      if (res?.success) {
        if (res?.data?.role !== 'Customer') {
          throw new Error('You are not allowed to login');
        }
        dispatch(setPolicy(res?.data?.policyList[0]?.policyNumber));
        dispatch(setSelectedPolicyObject(res?.data?.policyList[0]));
        dispatch(setUser(res?.data));
        dispatch(setToken(res?.data?.token));
      }
    } catch (e) {
      setLoading(false);
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const onPressToucdId = async () => {
    try {
      const rnBiometrics = new ReactNativeBiometrics({
        allowDeviceCredentials: true,
      });
      const {available} = await rnBiometrics.isSensorAvailable();
      if (available) {
        let {keysExist} = await rnBiometrics.biometricKeysExist();
        if (!keysExist) {
          throw new Error('Please login and enable biometric login first!');
        }
        const {success, signature} = await rnBiometrics.createSignature({
          promptMessage: 'Biometric Login',
          payload: String(biometric?.payload?.userId),
        });
        if (success) {
          let apiData = {
            signature,
            isAdmin: false,
            deviceToken: getToken(),
            payload: String(biometric?.payload?.userId),
          };
          setLoading(true);
          let res = await post(
            endpoints.auth.loginWithBiometric,
            apiData,
            false,
          );
          if (res?.success) {
            if (res?.data?.role !== 'Customer') {
              throw new Error('You are not allowed to login');
            }
            dispatch(setPolicy(res?.data?.policyList[0]?.policyNumber));
            dispatch(setSelectedPolicyObject(res?.data?.policyList[0]));
            dispatch(setUser(res?.data));
            dispatch(setToken(res?.data?.token));
          }
        }
      } else {
        throw new Error('Biometric not available!');
      }
    } catch (e) {
      console.log('e', e);
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };
  const onSubmitEmail = () => passwordRef.current.focus();
  const onPressForogotPassword = () => navigation.navigate('ForgotPassword');
  const onPressPurchase = () => navigation.navigate('PurchasePolicy');
  return {
    functions: {
      onPressSignup,
      onPressLogin,
      onPressForogotPassword,
      onSubmitEmail,
      onChangeText,
      onPressToucdId,
      onPressPurchase,
    },
    refs: {
      passwordRef,
    },
    states: {
      apiData,
      loading,
    },
  };
};
export default useLoginViewModel;
