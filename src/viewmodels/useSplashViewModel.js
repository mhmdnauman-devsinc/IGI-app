import {useCallback} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {setShowSplash} from '../redux/authSlice';
import {useFocusEffect} from '@react-navigation/native';

const useSplashViewModel = ({navigation}) => {
  const {isIntro} = useSelector(state => state.general);
  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      setTimeout(() => {
        navigateFurther();
      }, 3000);
    }, []),
  );

  const navigateFurther = () => {
    dispatch(setShowSplash(false));
    navigation.replace(isIntro ? 'Intro' : 'Login');
  };
};
export default useSplashViewModel;
