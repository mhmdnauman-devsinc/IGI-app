import {useNavigation} from '@react-navigation/native';

const useCoverNoteSuccessViewModel = () => {
  const navigation = useNavigation();

  const handleBackToHome = () => {
    navigation.navigate('GeneralHome');
  };

  const states = {};

  const actions = {
    handleBackToHome,
  };

  return {states, actions};
};

export default useCoverNoteSuccessViewModel;