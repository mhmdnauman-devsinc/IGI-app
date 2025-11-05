import {useNavigation} from '@react-navigation/native';

const useEmiratesViewModel = () => {
  const navigation = useNavigation();
  const header = [
    {name: 'Vitality Status', key: 'vitalityStatus'},
    {name: '1st Booking', key: 'firstBooking'},
    {name: '2nd Booking Onwards', key: 'secondBooking'},
    {name: 'All Booking', key: 'allBooking'},
  ];
  const businessHeader = [
    {name: 'Vitality Status', key: 'vitalityStatus'},
    {name: 'All Booking', key: 'allBooking1'},
    {name: 'All Booking', key: 'allBooking2'},
  ];
  const secondHeader = [
    {name: 'Vitality Members', key: 'vitalityMembers'},
    {name: 'Companion\n(Max 8 passengers)', key: 'companion'},
  ];
  const data = [
    {
      vitalityStatus: 'Bronze',
      firstBooking: '10%',
      secondBooking: '10%',
      allBooking: '10%',
    },
    {
      vitalityStatus: 'Silver',
      firstBooking: '13%',
      secondBooking: '13%',
      allBooking: '13%',
    },
    {
      vitalityStatus: 'Gold',
      firstBooking: '17%',
      secondBooking: '13%',
      allBooking: '13%',
    },
    {
      vitalityStatus: 'Platinum',
      firstBooking: '30%',
      secondBooking: '20%',
      allBooking: '10%',
    },
  ];

  const businessData = [
    {
      vitalityStatus: 'Bronze',
      allBooking1: '10%',
      allBooking2: '10%',
    },
    {
      vitalityStatus: 'Silver',
      allBooking1: '13%',
      allBooking2: '13%',
    },
    {
      vitalityStatus: 'Gold',
      allBooking1: '13%',
      allBooking2: '13%',
    },
    {
      vitalityStatus: 'Platinum',
      allBooking1: '20%',
      allBooking2: '10%',
    },
  ];
  const discountsAvailed = [
    {
      month: 'As of 2025',
      percent: '0%',
      amount: 'PKR 0',
    },
  ];

  const onPressTerms = () =>
    navigation.navigate('Pdf', {
      type: 'emirates',
      screenName: 'Terms and Conditions',
    });

  return {
    states: {
      header,
      data,
      secondHeader,
      businessData,
      businessHeader,
      discountsAvailed,
    },
    functions: {
      onPressTerms,
    },
  };
};

export default useEmiratesViewModel;
