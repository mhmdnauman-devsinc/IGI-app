import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {COLORS, vh} from '../../utils';
import {fonts} from '../../assets/fonts';
const InterRegular = ({name, numberOfLines, style}) => {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[styles.textStyle, style]}
      allowFontScaling={false}>
      {name}
    </Text>
  );
};

export default InterRegular;

const styles = StyleSheet.create({
  textStyle: {
    fontFamily: fonts.inter.regular,
    textAlign: 'center',
    color: COLORS.black,
    fontSize: vh * 1.3,
  },
});
