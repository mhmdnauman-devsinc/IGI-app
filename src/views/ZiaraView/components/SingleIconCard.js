import React from 'react';
import {Image, View} from 'react-native';
import {InterRegular} from '../../../components';
import styles from '../styles';

const SingleIconCard = ({icon, text}) => {
  return (
    <View style={[styles.whiteBg, styles.infoContainer]}>
      <Image source={icon} style={styles.infoIcon} />
      <InterRegular style={styles.infoText} name={text} />
    </View>
  );
};

export default SingleIconCard;
