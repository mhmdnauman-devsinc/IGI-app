import React from 'react';
import {StyleSheet, View} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const WhiteWrapper = ({children, style}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.childrenView}>{children}</View>
    </View>
  );
};

export default WhiteWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 3,
    borderRadius: vw * 2,
    paddingVertical: vh * 1.5,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    marginHorizontal: vh * 1.5,
    marginVertical: vw * 2,
  },
  childrenView: {
    paddingHorizontal: vw,
  },
});
