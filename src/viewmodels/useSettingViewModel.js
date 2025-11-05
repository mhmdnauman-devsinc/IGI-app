import {useNavigation} from '@react-navigation/native';
import {icons} from '../assets';
import {useState} from 'react';
import ReactNativeBiometrics from 'react-native-biometrics';
import {Toast, getMessage} from '../api/APIHelpers';
import {useDispatch, useSelector} from 'react-redux';
import {setBiometric} from '../redux/authSlice';
import {endpoints} from '../api/config';
import {post} from '../api/fetchHelpers';

const useSettingViewModel = () => {
  const dispatch = useDispatch();
  const {user, biometric} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [switchValue, setSwitchValue] = useState(biometric ? true : false);
  const navigation = useNavigation();

  const onToggle = async value => {
    try {
      const rnBiometrics = new ReactNativeBiometrics();
      if (value == true) {
        const {available} = await rnBiometrics.isSensorAvailable();
        if (!available) {
          throw new Error('No Sensor Available!');
        }
        setLoading(true);
        let {publicKey} = await rnBiometrics.createKeys();
        let res = await post(endpoints.auth.savePublicKey, publicKey, false);
        if (res?.success) {
          dispatch(
            setBiometric({
              payload: {
                userId: user?.id,
              },
            }),
          );
          setSwitchValue(true);
          Toast.success('Biometrics Enabled!');
        }
      } else {
        let {keysExist} = await rnBiometrics.biometricKeysExist();
        if (keysExist) {
          const {keysDeleted} = await rnBiometrics.deleteKeys();
          if (!keysDeleted) {
            throw new Error('Can not remove biometrics');
          }
        }
        setLoading(true);
        let res = await post(endpoints.auth.savePublicKey, null, false);
        if (res?.success) {
          dispatch(setBiometric(null));
          setSwitchValue(false);
        }
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };
  const data = [
    // {
    //   id: 1,
    //   name: 'Security',
    //   description: 'Make changes to your account',
    //   icon: icons.user,
    // },
    {
      id: 4,
      name: 'Reset Password',
      route: 'UpdatePassword',
      description: 'Tap change your password',
      icon: icons.shieldDone,
    },
    {
      id: 2,
      name: 'Face ID / Finger Print',
      description: 'Manage your device security',
      icon: icons.lock,
      showSwitch: true,
    },
    {
      id: 3,
      name: 'Terms & Conditions',
      description: 'A terms and conditions agreement',
      icon: icons.shieldDone,
      route: 'TermsAndConditions',
    },

    // {
    //   id: 5,
    //   name: 'Two-Factor Authentication',
    //   description: 'Further secure your account for safety',
    //   icon: icons.twoFa,
    // },
  ];
  const onPressItem = route => {
    if (route) {
      navigation.navigate(route);
    }
  };
  return {
    states: {
      data,
      loading,
      switchValue,
    },
    functions: {
      onPressItem,
      onToggle,
    },
  };
};
export default useSettingViewModel;
