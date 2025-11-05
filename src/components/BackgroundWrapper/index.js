import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {COLORS, vw} from '../../utils';
import {images} from '../../assets';
const BackgroundWrapper = ({children}) => {
  return (
    <View style={styles.container}>
      <Image style={styles.backgroundIcon} source={images.wrapper} />
      <View style={styles.childrenView}>{children}</View>
    </View>
  );
};
export default BackgroundWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  backgroundIcon: {
    width: '100%',
    height: '80%',
  },
  childrenView: {
    paddingHorizontal: vw * 4,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
});
