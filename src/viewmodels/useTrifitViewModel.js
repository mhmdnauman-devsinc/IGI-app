import {useNavigation} from '@react-navigation/native';
const useTrifitViewModel = () => {
  const navigation = useNavigation();
  const features = [
    'Access to premium gym facilities',
    'Professional fitness trainers',
    'Flexible Vitality member perks',
  ];
  const onPressTerms = () =>
    navigation.navigate('Pdf', {
      type: 'trifit',
      screenName: 'Terms and Conditions',
    });
  return {
    states: {
      features,
    },
    functions: {
      onPressTerms,
    },
  };
};

export default useTrifitViewModel;
