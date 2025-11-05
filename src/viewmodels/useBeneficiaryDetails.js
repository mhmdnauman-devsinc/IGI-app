import {useCallback, useState} from 'react';
import {Toast, getMessage} from '../api/APIHelpers';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const useBeneficiaryDetails = () => {
  const [data, setData] = useState([]);
  const {selectedPolicy, selectedPolicyObject} = useSelector(
    state => state.general,
  );
  const [loading, setLoading] = useState(false);
  const loadData = async () => {
    try {
      setLoading(true);
      const res = await post(
        endpoints.beneficiaryDetails.all,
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
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  return {
    states: {
      loading,
      data,
      selectedPolicyObject,
    },
  };
};
export default useBeneficiaryDetails;
