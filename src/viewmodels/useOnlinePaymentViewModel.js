/* eslint-disable react-hooks/exhaustive-deps */
import {useNavigation} from '@react-navigation/native';
import {useEffect, useMemo, useState} from 'react';
import {Toast, getMessage} from '../api/APIHelpers';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {useSelector} from 'react-redux';

const useOnlinePaymentViewModel = ({route}) => {
  const {data} = route?.params || {};
  const amountField = useMemo(() => {
    const fieldObject = data?.ServiceRequestFields?.filter(
      record => record?.Id === 215,
    )[0];
    return fieldObject?.value;
  }, [data]);

  const paymentTypes = [
    {name: 'Topup Payments', value: 1},
    {name: 'Premium Enhancement', value: 2},
    {name: 'Premium Payment', value: 3},
  ];

  useEffect(() => {
    if (amountField) {
      setAmount(amountField);
    }
    setSelectedType(paymentTypes[0]);
  }, [amountField]);

  const {selectedPolicy} = useSelector(state => state.general);
  const [amount, setAmount] = useState('0');
  const [selectedType, setSelectedType] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const onPressPayNow = async () => {
    let apiData = {
      policyNumber: selectedPolicy,
      amount: parseFloat(amount),
      paymentType: selectedType?.value,
    };
    try {
      if (selectedType?.value !== 3) {
        if (!parseFloat(amount) > 0) {
          throw new Error('Amount should be greater than 0');
        }
      }
      setLoading(true);
      const res = await post(
        endpoints.payment.createTransaction,
        apiData,
        false,
      );

      if (!res?.success) {
        throw new Error(getMessage(res?.message));
      }
      navigation.navigate('WebView', {
        title: 'Payment',
        link: res?.data?.transaction?.paymentPage,
      });
    } catch (e) {
      console.log(getMessage(e));
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const onSelect = type => {
    setSelectedType(type);
  };
  return {
    functions: {
      onPressPayNow,
      onSelect,
      setAmount,
    },
    states: {
      loading,
      paymentTypes,
      selectedType,
      amount,
    },
  };
};
export default useOnlinePaymentViewModel;
