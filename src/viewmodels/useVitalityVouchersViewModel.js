import {useCallback, useState} from 'react';
import {icons} from '../assets';
import {LayoutAnimation} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {formatCurrency} from '../utils';

const useVitalityVouchersViewModel = () => {
  const {selectedPolicy} = useSelector(state => state.general);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await post(
        endpoints.cashback.getVouchers,
        selectedPolicy,
        false,
      );
      if (res?.data) {
        let temp = [...data];
        temp[0].totalAmount = formatCurrency(
          res?.data?.mobileToUpDetail?.totalAvailedAmount,
        );
        temp[0].totalVouchers =
          res?.data?.mobileToUpDetail?.totalAvailedVouchers;

        temp[1].totalAmount = formatCurrency(
          res?.data?.movieTicketDetail?.totalAvailedAmount,
        );
        temp[1].totalVouchers =
          res?.data?.movieTicketDetail?.totalAvailedVouchers;

        temp[2].totalAmount = formatCurrency(
          res?.data?.foodPandaDetail?.totalAvailedAmount,
        );
        temp[2].totalVouchers =
          res?.data?.foodPandaDetail?.totalAvailedVouchers;

        temp[3].totalAmount = formatCurrency(
          res?.data?.fuelRewardDetail?.totalAvailedAmount,
        );
        temp[3].totalVouchers =
          res?.data?.fuelRewardDetail?.totalAvailedVouchers;

        setData(temp);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  const [data, setData] = useState([
    {
      icon: icons.callVouchers,
      discount: 'PKR 500',
      text: 'Mobile Top-up',
      totalAmount: 0,
      totalVouchers: 0,
    },
    {
      icon: icons.videoVouchers,
      discount: '50% OFF',
      text: 'Movie Tickets',
      totalAmount: 'PKR 50,000',
      totalVouchers: 100,
    },
    {
      icon: icons.discountVouchers,
      discount: 'Foodpanda ',
      text: 'Vouchers ',
      totalAmount: 'PKR 50,000',
      totalVouchers: 100,
    },
    {
      icon: icons.discountVouchers,
      discount: 'Fuel Reward',
      text: 'Vouchers',
      totalAmount: 'PKR 50,000',
      totalVouchers: 100,
    },
  ]);
  const toggleAccordion = (index, isClose) => {
    let temp = [...data];
    if (isClose) {
      temp[index].isOpen = false;
    } else {
      temp[index].isOpen = !temp[index].isOpen;
    }
    setData(temp);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  };

  const onPressTerms = route => {
    navigation.navigate(route);
  };
  return {
    states: {
      data,
      loading,
    },
    functions: {
      toggleAccordion,
      onPressTerms,
    },
  };
};
export default useVitalityVouchersViewModel;
