import {useCallback, useLayoutEffect, useState} from 'react';
import {endpoints} from '../api/config';
import {post} from '../api/fetchHelpers';
import {useSelector} from 'react-redux';
import {Toast, getMessage} from '../api/APIHelpers';
import {useFocusEffect} from '@react-navigation/native';

const usePolicyModelView = ({navigation}) => {
  const {user} = useSelector(state => state.auth);
  const {selectedPolicyObject} = useSelector(state => state.general);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  useLayoutEffect(() => {
    if (selectedPolicyObject?.company === 'Takaful') {
      navigation.setOptions({headerTitle: 'My Memberships'});
    } else {
      navigation.setOptions({headerTitle: 'My Policies'});
    }
  }, [navigation, selectedPolicyObject]);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await post(endpoints.policies.myPolicies, user?.cnic, false);
      if (res?.success) {
        setData(res?.data);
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
      return () => {
        setData([]);
      };
    }, []),
  );
  // const data = [
  //   {
  //     id: 1,
  //     name: 'Fatima Tahir',
  //     coverage: 'PKR xxx,xxx',
  //     next: 'PKR 12,500',
  //     policyNo: '111 2321',
  //     terms: '5 Years',
  //     dueDate: '20Jan-2024',
  //   },
  //   {
  //     id: 2,
  //     name: 'Mohammad Junaid Tahir',
  //     coverage: 'PKR xxx,xxx',
  //     next: 'PKR 12,500',
  //     policyNo: '111 1122',
  //     terms: '5 Years',
  //     dueDate: '15Jan-2024',
  //   },
  //   {
  //     id: 3,
  //     name: 'Mohammad Aslam Tahir',
  //     coverage: 'PKR xxx,xxx',
  //     next: 'PKR 12,500',
  //     policyNo: '111 2233',
  //     terms: '5 Years',
  //     dueDate: '20Jan-2024',
  //   },
  // ];

  return {
    states: {
      loading,
      data,
    },
  };
};
export default usePolicyModelView;
