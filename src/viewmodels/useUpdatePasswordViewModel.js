import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {useSelector} from 'react-redux';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {Toast, getMessage} from '../api/APIHelpers';
import {validateEmptyObject} from '../utils';

const useUppdatePasswordViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [apiData, setApiData] = useState({
    email: {
      label: 'Email',
      value: user?.email,
    },
    oldPassword: {
      label: 'Old Password',
      value: '',
    },
    newPassword: {
      label: 'New Password',
      value: '',
    },
    confirmPassword: {
      label: 'Confirm Password',
      value: '',
    },
  });
  const navigation = useNavigation();

  const onChangeText = (fieldName, value) => {
    setApiData({
      ...apiData,
      [fieldName]: {...apiData[fieldName], value: value},
    });
  };

  const onPressCreatePassword = async () => {
    try {
      setLoading(true);
      let unRefrenceObject = JSON.parse(JSON.stringify(apiData));
      let _apiData = validateEmptyObject(unRefrenceObject);
      if (_apiData?.confirmPassword !== _apiData?.newPassword) {
        throw new Error('New Password & Confirm Password should be same!');
      }
      const res = await post(endpoints.auth.changePassword, _apiData, false);
      if (!res?.success) {
        throw new Error(res?.message);
      }
      Toast.success(res?.message);
      navigation.goBack();
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };
  return {
    states: {
      loading,
      apiData,
    },
    functions: {
      onPressCreatePassword,
      onChangeText,
    },
  };
};
export default useUppdatePasswordViewModel;
