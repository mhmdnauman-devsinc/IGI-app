import React from 'react';
import {Image} from 'react-native';
import {images} from '../../assets';
import styles from './styles';

const SplashView = () => {
  return <Image style={styles.container} source={images.splash} />;
};
export default SplashView;
