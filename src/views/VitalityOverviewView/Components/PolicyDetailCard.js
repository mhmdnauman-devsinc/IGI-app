import {View, StyleSheet, Image} from 'react-native';
import React from 'react';
import {COLORS, vh, vw} from '../../../utils';
import {InterBold, InterRegular} from '../../../components';

const PolicyDetailCard = ({icon, label, value}) => {
  return (
    <View style={styles.container}>
      <Image source={icon} style={styles.image} />
      <View>
        <InterRegular name={label} />
        <InterBold name={value} />
      </View>
    </View>
  );
};

export default PolicyDetailCard;

const styles = StyleSheet.create({
  container: {
    width: '30%',
    marginLeft: '3%',
    borderWidth: vw * 0.4,
    borderRadius: vw * 3.5,
    borderColor: COLORS.borderColorLight,
    paddingVertical: vh * 1.5,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: vw * 10,
    height: vh * 4,
    resizeMode: 'contain',
  },
});
