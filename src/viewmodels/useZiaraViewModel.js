import {useNavigation} from '@react-navigation/native';
import {icons} from '../assets';
import moment from 'moment';
import {Linking} from 'react-native';

const useZiaraViewModel = () => {
  const navigation = useNavigation();
  const eligibilityRequirements = [
    {
      icon: icons.ziaraUser,
      text: 'You must be a registered IGI life Vitality customer.',
    },
    {
      icon: icons.mobileApp,
      text: 'Download and register on the IGI Vitality App.',
    },
    {
      icon: icons.calender,
      text: 'New members must wait 8 weeks before access.',
    },
  ];

  const vitalityDiscounts = [
    {icon: icons.bronzeAward, title: 'Bronze', value: '0%'},
    {icon: icons.silverAward, title: 'Silver', value: '5%'},
    {icon: icons.goldAward, title: 'Gold', value: '7%'},
    {icon: icons.platinumAward, title: 'Platinum', value: '10%'},
  ];

  const bookingTerms = [
    {
      icon: icons.name,
      text: 'No name changes allow after booking',
    },
    {
      icon: icons.id,
      text: 'Must use name matching passport',
    },
    {
      icon: icons.passport,
      text: 'Valid passport/CNIC required',
    },
    {
      icon: icons.refund,
      text: 'Refund take 6 - 12 weeks (subject to Ziara T&Cs)',
    },
  ];
  const discountsAvailed = [
    {
      month: `${moment().format('MMM')} - ${moment().format('YYYY')}`,
      percent: '0%',
      amount: 'PKR 0',
    },
  ];

  const onPressCreatePackage = () => {
    Linking.openURL('https://ziara.co/');
  };

  const onPressTerms = () =>
    navigation.navigate('Pdf', {
      type: 'ziara',
      screenName: 'Terms and Conditions',
    });
  return {
    states: {
      eligibilityRequirements,
      vitalityDiscounts,
      bookingTerms,
      discountsAvailed,
    },
    functions: {
      onPressTerms,
      onPressCreatePackage,
    },
  };
};

export default useZiaraViewModel;
