import React from 'react';
import {View} from 'react-native';
import {COLORS, vw} from '../../../utils';
import {InterMedium} from '../../../components';

const ShadedBadge = ({label, type}) => {
  const backgroundColor = {
    connected: COLORS.successLight,
    redeemed: COLORS.redeemed,
    active: COLORS.active,
  }[type];

  const textColor = {
    connected: COLORS.successDark,
    redeemed: COLORS.black,
    active: COLORS.activeDark,
  }[type];
  return (
    <View
      style={{
        paddingHorizontal: vw * 5,
        paddingVertical: vw,
        borderRadius: vw * 4,
        backgroundColor,
      }}>
      <InterMedium style={{color: textColor, fontSize: vw * 3.3}} name={label} />
    </View>
  );
};

export default ShadedBadge;
