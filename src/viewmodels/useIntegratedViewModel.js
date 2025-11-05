import {useCallback, useState} from 'react';
import {icons} from '../assets';
import {useSelector} from 'react-redux';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {post} from '../api/fetchHelpers';
import {endpoints, pages_base_url} from '../api/config';
import {getMessage, Toast} from '../api/APIHelpers';
import moment from 'moment';
const useIntegratedViewModel = () => {
  const navigation = useNavigation();
  const {selectedPolicy} = useSelector(state => state.general);
  const [loading, setLoading] = useState(false);
  const [vitalityStatus, setVitalityStatus] = useState(null);
  const loadData = async () => {
    try {
      setLoading(true);
      const res = await post(
        endpoints.integratedBenefit.integratedBenefitDetails,
        selectedPolicy,
        false,
      );

      if (!res?.success) {
        throw new Error(res?.message);
      }
      if (res?.data?.length > 0) {
        const current = res?.data[0];
        const statusHistory = res?.data?.map(item => ({
          year: moment(item?.effectiveDate).format('YYYY'),
          currentStatus: item?.currentStatus,
          vitalityStatus: item?.vitalityStatus,
          amount: item?.ibAmount,
          benefitsNotExist: item?.benefitsNotExist,
        }));

        setVitalityStatus({current, statusHistory});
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

  const calculateEarnedBenefitsSum = () => {
    let sum = 0;
    if (vitalityStatus?.statusHistory?.length > 0) {
      vitalityStatus?.statusHistory?.forEach(record => {
        sum = sum + record?.amount;
      });
    }
    return sum;
  };
  const header = [
    {name: 'Multiple', key: 'multiple'},
    {name: 'Bronze', key: 'bronze'},
    {name: 'Silver', key: 'silver'},
    {name: 'Gold', key: 'gold'},
    {name: 'Platinum', key: 'platinum'},
  ];
  const data = [
    {
      multiple: '5-10',
      bronze: '0.0%',
      silver: '0.0%',
      gold: '0.0%',
      platinum: '0.0%',
    },
    {
      multiple: '11-20',
      bronze: '0.0%',
      silver: '2.0%',
      gold: '4.0%',
      platinum: '9.0%',
    },
    {
      multiple: '21 & Higher',
      bronze: '0.0%',
      silver: '4.0%',
      gold: '8.0%',
      platinum: '18.0%',
    },
  ];
  const statusWidth = {
    bronze: '10%',
    silver: '40%',
    gold: '65%',
    platinum: '95%',
  };
  const earnedBenefits = [
    {
      year: '2024',
      value: 'Silver',
      icon: icons.silver,
    },
    {
      year: '2023',
      value: 'Bronze',
      icon: icons.bronze,
    },
  ];

  return {
    states: {
      header,
      data,
      vitalityStatus,
      earnedBenefits,
      statusWidth,
      loading,
    },
    functions: {
      calculateEarnedBenefitsSum,
    },
  };
};
export default useIntegratedViewModel;
