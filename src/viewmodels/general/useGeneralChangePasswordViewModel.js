import {useNavigation, useRoute} from '@react-navigation/native';
import {useState} from 'react';
import {Toast, getMessage} from '../../api/APIHelpers';
import {generalPost} from '../../api/fetchHelpers';
import {generalAuthEndpoints} from '../../api/config';

const useGeneralChangePasswordViewModel = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const userId = route?.params?.userId;

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChangePassword = async () => {
    try {
      if (!userId) {
        throw new Error('Missing user reference. Please restart the flow.');
      }
      if (!password?.trim()) {
        throw new Error('Please enter Password');
      }
      if (!confirmPassword?.trim()) {
        throw new Error('Please confirm Password');
      }
      if (password.trim() !== confirmPassword.trim()) {
        throw new Error('Passwords do not match');
      }
      setLoading(true);
      const payload = {
        userId,
        password: password.trim(),
        confirmPassword: confirmPassword.trim(),
      };
      const res = await generalPost(
        generalAuthEndpoints.createPassword,
        payload,
        false,
      );
      if (!res?.success) {
        throw new Error(res?.message || 'Unable to reset password.');
      }
      Toast.success(res?.message || 'Password updated successfully.');
      navigation.navigate('Login');
    } catch (error) {
      Toast.error(getMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigation.navigate('Login');
  };

  return {
    states: {
      password,
      setPassword,
      confirmPassword,
      setConfirmPassword,
      loading,
      showPassword,
      setShowPassword,
      showConfirmPassword,
      setShowConfirmPassword,
      handleChangePassword,
      handleBackToLogin,
    },
  };
};

export default useGeneralChangePasswordViewModel;
