import React from 'react';
import {Image, StyleSheet} from 'react-native';
import {images} from '../../assets';
import {vh, vw} from '../../utils';
import {InterRegular, InterSemiBold} from '../index';

const NoDataView = ({imageStyle}) => {
  return (
    <>
      <Image
        style={[styles.noDataImage, imageStyle]}
        source={images.noDataView}
      />
      <InterSemiBold style={styles.sorry} name={'Sorry!'} />
      <InterRegular name={"We Haven't Found Any Data!"} />
    </>
  );
};
export default NoDataView;

const styles = StyleSheet.create({
  noDataImage: {
    height: vh * 17,
    alignSelf: 'center',
    width: vw * 30,
    resizeMode: 'contain',
  },
  sorry: {
    marginTop: vh,
    fontSize: vh * 2,
  },
});
