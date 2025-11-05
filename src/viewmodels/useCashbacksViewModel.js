import {useCallback, useState} from 'react';
import {post} from '../api/fetchHelpers';
import {endpoints, pages_base_url} from '../api/config';
import {useSelector} from 'react-redux';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import moment from 'moment';
import {getMessage, Toast} from '../api/APIHelpers';

const useCashbacksViewModel = () => {
  const navigation = useNavigation();
  const [cashbackData, setCashbackData] = useState([]);
  const {selectedPolicy} = useSelector(state => state.general);
  const [loading, setLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await post(
        endpoints.cashback.cashbackDetails,
        selectedPolicy,
        false,
      );
      const updateMonth =
        res?.data?.cashbackHistories?.length > 0
          ? res?.data?.cashbackHistories.map(item => ({
              ...item,
              formatMonth: moment(`${item?.effectiveDate}`, 'YYYYMMDD').format(
                'MMM / YYYY',
              ),
            }))
          : [];

      setCashbackData({
        ...res?.data,
        cashbackHistories: updateMonth,
      });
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

  const onPressArrowIcon = () => {
    setShowHistory(!showHistory);
  };
  const onPressTerms = () => {
    let obj = {
      link: pages_base_url + 'CashBackTerms&Condition',
      title: 'Terms and Conditions',
    };
    navigation.navigate('WebView', obj);
  };
  return {
    states: {
      loading,
      cashbackData,
      showHistory,
    },
    functions: {
      onPressArrowIcon,
      onPressTerms,
    },
  };
};
export default useCashbacksViewModel;
