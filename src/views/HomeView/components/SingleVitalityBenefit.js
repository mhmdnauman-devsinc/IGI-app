import React from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {COLORS, vh, vw} from '../../../utils';
import {InterRegular} from '../../../components';

const SingleVitalityBenefit = ({icon, name, onPressMenu}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={onPressMenu}
        activeOpacity={0.8}
        style={styles.benefitView}>
        <Image style={styles.benefitIcon} source={icon} />
      </TouchableOpacity>
      <InterRegular style={styles.nameText} name={name} />
    </View>
  );
};

export default SingleVitalityBenefit;

const styles = StyleSheet.create({
  container: {
    width: vw * 33,
    justifyContent: 'center',
    alignItems: 'center',
  },
  benefitView: {
    height: vw * 16,
    width: vw * 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: vh * 2,
    borderRadius: (vw * 16) / 2,
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  benefitIcon: {
    width: '45%',
    height: '45%',
    resizeMode: 'contain',
  },
  nameText: {
    fontSize: vw * 3.5,
    marginVertical: vh,
  },
});
