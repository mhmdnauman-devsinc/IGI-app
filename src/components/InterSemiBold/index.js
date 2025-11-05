import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {COLORS, vh} from '../../utils';
import {fonts} from '../../assets/fonts';
const InterSemiBold = ({name, numberOfLines, style}) => {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[styles.textStyle, style]}
      allowFontScaling={false}>
      {name}
    </Text>
  );
};

export default InterSemiBold;

const styles = StyleSheet.create({
  textStyle: {
    fontFamily: fonts.inter.semibold,
    textAlign: 'center',
    color: COLORS.black,
    fontSize: vh * 1.3,
  },
});
