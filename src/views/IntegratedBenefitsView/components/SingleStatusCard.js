import React from 'react';
import {Image, View} from 'react-native';
import {InterBold, InterMedium} from '../../../components';
import styles from '../styles';
import {icons} from '../../../assets';

const SingleStatusCard = ({status, points, isActive, badge}) => {
  return (
    <View style={styles.statusCard}>
      {isActive && <Image source={icons.tickIcon} style={styles.checkIcon} />}
      <InterBold style={styles.earnedLabels} name={status} />
      <InterMedium style={styles.statusPoints} name={`${points} pts`} />
      <Image
        source={badge}
        style={isActive ? styles.statusBadgeA : styles.statusBadge}
      />
    </View>
  );
};

export default SingleStatusCard;
