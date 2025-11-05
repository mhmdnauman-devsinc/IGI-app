import React from 'react';
import {Image, ImageBackground, TouchableOpacity} from 'react-native';
import styles from '../styles';
import {InterBold} from '../../../components';
import {images} from '../../../assets';

const SingleDashboardItem = ({onPressContainer, name, icon}) => {
  return (
    <ImageBackground
      imageStyle={{resizeMode: 'stretch'}}
      style={styles.singleBoxContainer}
      source={images.shadowContainer}>
      <TouchableOpacity
        onPress={onPressContainer}
        style={styles.inheritContainer}>
        <Image style={styles.menuImage} source={icon} />
        <InterBold style={styles.menuItem} name={name} />
      </TouchableOpacity>
    </ImageBackground>
  );
};
export default SingleDashboardItem;
