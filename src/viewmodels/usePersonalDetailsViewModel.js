import {useCallback, useState} from 'react';
import {Toast, getMessage} from '../api/APIHelpers';
import {endpoints} from '../api/config';
import {post} from '../api/fetchHelpers';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const usePersonalDetailsViewModel = () => {
  const {selectedPolicy, selectedPolicyObject} = useSelector(
    state => state.general,
  );
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  useFocusEffect(
    useCallback(() => {
      loadData(selectedPolicy);
    }, []),
  );
  const loadData = async policyNumber => {
    try {
      setLoading(true);
      const res = await post(
        endpoints.personalDetails.details,
        policyNumber,
        false,
      );
      if (!res?.success) {
        throw new Error(res?.message);
      }
      setData(res?.data);
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };
  return {
    states: {
      loading,
      data,
      selectedPolicyObject,
    },
  };
};
export default usePersonalDetailsViewModel;
