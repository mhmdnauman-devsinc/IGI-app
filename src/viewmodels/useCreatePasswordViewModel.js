import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {Toast, getMessage} from '../api/APIHelpers';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';

const useCreatePasswordViewModel = ({route}) => {
  const {email} = route?.params || {};
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const onPressCreatePassword = async () => {
    try {
      setLoading(true);
      if (!newPassword) {
        throw new Error('Please Enter Password');
      }
      if (!confirmPassword) {
        throw new Error('Please Enter New Password');
      }
      if (newPassword !== confirmPassword) {
        throw new Error('Password & Confirm Password should be same.');
      }
      const res = await post(
        endpoints.auth.resetPassword,
        {
          email,
          newPassword,
        },
        false,
      );
      if (res?.success) {
        navigation.replace('Login');
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };
  return {
    functions: {
      setNewPassword,
      setConfirmPassword,
      onPressCreatePassword,
    },
    states: {
      loading,
    },
  };
};
export default useCreatePasswordViewModel;
