import React from 'react';
import {ActivityIndicator, StyleSheet} from 'react-native';
import {COLORS, vh} from '../../utils';
const Loader = ({size, color, style}) => {
  return (
    <ActivityIndicator
      size={size ?? 'large'}
      style={[styles.container, style]}
      color={color ?? COLORS.buttonColor}
    />
  );
};
export default Loader;

const styles = StyleSheet.create({
  container: {
    marginVertical: vh,
    alignSelf: 'center',
  },
});
