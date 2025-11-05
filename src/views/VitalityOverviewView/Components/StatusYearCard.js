import {View, StyleSheet, Image} from 'react-native';
import React from 'react';
import {COLORS, vh, vw} from '../../../utils';
import {InterBold, InterRegular} from '../../../components';

const StatusYearCard = ({icon, label, value}) => {
  return (
    <View style={styles.container}>
      <Image source={icon} style={styles.image} />
      <View>
        <InterBold name={label} style={styles.textStyle} />
        <InterRegular
          name={value}
          style={[
            styles.textStyle,
            value === 'Completed' && {color: COLORS.successDark},
          ]}
        />
      </View>
    </View>
  );
};

export default StatusYearCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: vw * 2,
    borderWidth: vw * 0.6,
    backgroundColor: COLORS.white,
    borderRadius: vw * 4,
    borderColor: COLORS.borderColorLight,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 3,
    paddingRight: vw * 4,
    width: '48%',
  },
  image: {
    width: vw * 10,
    height: vh * 3,
    resizeMode: 'contain',
  },
  textStyle: {
    textAlign: 'left',
    fontSize: vw * 3,
  },
});
