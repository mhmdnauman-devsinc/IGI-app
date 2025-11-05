import React, {useState} from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
import {InterRegular} from '..';

const RadioButton = ({text, textStyle, onPressRadioButton, selected}) => {
  return (
    <TouchableOpacity onPress={onPressRadioButton} style={styles.container}>
      <View style={styles.circledView}>
        {selected && <View style={styles.innerCircle}></View>}
      </View>
      <InterRegular style={[styles.text, textStyle]} name={text} />
    </TouchableOpacity>
  );
};
export default RadioButton;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginTop: vh,
    alignItems: 'center',
  },
  circledView: {
    height: vw * 3,
    width: vw * 3,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: COLORS.buttonColor,
    borderRadius: (vw * 3) / 2,
  },
  innerCircle: {
    width: vw * 1.5,
    height: vw * 1.5,
    backgroundColor: COLORS.buttonColor,
    borderRadius: (vw * 1.5) / 2,
  },
  text: {
    fontSize: vh * 1.4,
    marginLeft: vw * 2,
  },
});
