import {useCallback, useState} from 'react';
import {Toast, getMessage} from '../api/APIHelpers';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {Linking} from 'react-native';

const useProductDetails = () => {
  const {selectedPolicy, selectedPolicyObject} = useSelector(
    state => state.general,
  );
  const [data, setData] = useState([]);
  const [openLoading, setOpenLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await post(endpoints.policies.details, selectedPolicy, false);
      if (res?.success) {
        setData(!res?.data ? [] : [res?.data]);
      } else {
        throw new Error(res?.message);
      }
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

  const openPdf = async url => {
    try {
      setOpenLoading(true);
      await Linking.openURL(url);
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setOpenLoading(false);
    }
  };

  // const data = [
  //   {id: 1, label: 'Product Name', value: 'Life Insurance'},
  //   {id: 1, label: 'Cash Value', value: 'PKR 900,000'},
  //   {id: 1, label: 'Policy Number', value: 'P01001'},
  //   {id: 1, label: 'Total Premium Amount', value: 'PKR 1,000,000'},
  //   {id: 1, label: 'Basic Premium Amount', value: 'PKR 500,000'},
  //   {id: 1, label: 'Riders Premium Amount', value: 'PKR 500,000'},
  //   {id: 1, label: 'Mode of Payment', value: 'Online'},
  //   {id: 1, label: 'Maturity Date:', value: '15/12/2023'},
  //   {id: 1, label: 'Elective Maturity Date', value: '12/12/2023'},
  //   {id: 1, label: 'Premium Paying Term', value: '30 days'},
  //   {id: 1, label: 'Next Due Date', value: '15/01/2024'},
  //   {id: 1, label: 'Partial Surrender', value: 'Yes'},
  //   {id: 1, label: 'Loan', value: 'No'},
  //   {id: 1, label: 'Duplicate Policy Documents', value: 'policy-doc.pdf'},
  //   {id: 1, label: 'Quarter Statement', value: 'quart-status.pdf'},
  // ];

  return {
    functions: {
      openPdf,
    },
    states: {
      data,
      loading,
      openLoading,
      selectedPolicyObject,
    },
  };
};
export default useProductDetails;
