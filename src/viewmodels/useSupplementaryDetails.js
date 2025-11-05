import {useCallback, useState} from 'react';
import {Toast, getMessage} from '../api/APIHelpers';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const useSupplementaryDetails = () => {
  const [data, setData] = useState(null);
  const {selectedPolicy} = useSelector(state => state.general);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await post(
        endpoints.supplementaryDetails.details,
        selectedPolicy,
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
    },
  };
};

export default useSupplementaryDetails;
