import React from 'react';
import SplashView from '../../views/SplashView';
import useSplashViewModel from '../../viewmodels/useSplashViewModel.js';

const Splash = ({navigation}) => {
  useSplashViewModel({navigation});
  return <SplashView />;
};

export default Splash;
