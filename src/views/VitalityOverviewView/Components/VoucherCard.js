import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {InterBold, InterRegular} from '../../../components';
import {COLORS, vh, vw} from '../../../utils';

const VoucherCard = ({icon, text, textBold}) => {
  return (
    <View style={[styles.whiteBg, styles.infoContainer]}>
      <Image source={icon} style={styles.infoIcon} />
      <View style={styles.rightSideView}>
        <InterRegular style={styles.infoText} name={text} />
        <InterBold name={textBold} style={styles.boldText} />
      </View>
    </View>
  );
};

export default VoucherCard;

const styles = StyleSheet.create({
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  whiteBg: {
    width: '100%',
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 3,
    backgroundColor: COLORS.white,
    borderRadius: vw * 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
    marginVertical: vh * 0.7,
  },
  boldText: {
    textAlign: 'left',
    fontSize: vw * 4,
  },
  infoIcon: {
    width: '10%',
    height: vh * 4,
    resizeMode: 'contain',
  },
  infoText: {
    fontSize: vw * 3.7,
    textAlign: 'left',
  },
  rightSideView: {
    marginLeft: '5%',
    width: '85%',
  },
});
