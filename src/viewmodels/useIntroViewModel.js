import {useState} from 'react';
import {images} from '../assets';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {setIsIntro} from '../redux/generalSlice';

const useIntroViewModel = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [currentValue, setCurrentValue] = useState(0);
  const onPressNext = () => {
    if (currentValue < paginationArray?.length - 1) {
      setCurrentValue(currentValue + 1);
    } else {
      dispatch(setIsIntro(false));
      onPressSkip();
    }
  };
  const paginationArray = [
    {
      index: 0,
      heading: 'Making Process Paperless',
      image: images.intro1,
      description:
        'Revolutionizing insurance operations with a streamlined, paperless efficiency approach.',
    },
    {
      index: 1,
      image: images.intro2,
      heading: 'Steadfast Financial Assistance',
      description:
        'Ensuring a brighter and more resilient future for you and your loved ones.',
    },
    {
      image: images.intro3,
      index: 2,
      heading: 'Protect Loved Ones Financially',
      description:
        'Allowing your loved ones to maintain their quality of life. Beyond the monetary aspect.',
    },
  ];
  const onPressSkip = () => {
    dispatch(setIsIntro(false));
    navigation.replace('Login');
  };

  return {
    states: {
      currentValue,
      paginationArray,
    },
    functions: {
      onPressNext,
      onPressSkip,
    },
  };
};

export default useIntroViewModel;
