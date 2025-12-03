import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {Toast, getMessage} from '../../api/APIHelpers';
import {validateEmptyObject} from '../../utils';
import {generalPost} from '../../api/fetchHelpers';
import {generalAuthEndpoints} from '../../api/config';
import {useDispatch} from 'react-redux';
import {setToken, setUser} from '../../redux/authSlice';

const useGeneralLoginViewModel = () => {
  const [apiData, setApiData] = useState({
    identifier: {
      label: 'Email / CNIC',
      value: '',
    },
    password: {
      label: 'Password',
      value: '',
    },
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const onChangeText = (fieldName, value) => {
    setApiData({
      ...apiData,
      [fieldName]: {...apiData[fieldName], value: value},
    });
  };

  const handleLogin = async () => {
    try {
      setLoading(true);
      const preparedData = validateEmptyObject(
        JSON.parse(JSON.stringify(apiData)),
      );
      const payload = {
        identifier: preparedData.identifier,
        password: preparedData.password,
      };
      const res = await generalPost(generalAuthEndpoints.login, payload, false);
      console.log(res);
      if (!res?.data?.Token) {
        throw new Error(res?.message || 'Unable to login, please try again.');
      }
      dispatch(
        setUser({
          ...res?.data,
        }),
      );
      dispatch(setToken(res?.data?.Token));
      Toast.success(res?.message || 'Logged in successfully.');
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setShowForgotPasswordModal(true);
  };

  const handleSignup = () => {
    navigation.navigate('GeneralSignup');
  };

  return {
    states: {
      email: apiData.identifier.value,
      setEmail: value => onChangeText('identifier', value),
      password: apiData.password.value,
      setPassword: value => onChangeText('password', value),
      loading,
      showPassword,
      setShowPassword,
      showForgotPasswordModal,
      setShowForgotPasswordModal,
      handleLogin,
      handleForgotPassword,
      handleSignup,
      navigation,
    },
  };
};

export default useGeneralLoginViewModel;
