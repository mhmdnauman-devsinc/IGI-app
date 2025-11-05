import React from 'react';
import {Image, Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import {COLORS, vh, vw} from '../../../utils';
import {icons} from '../../../assets';
const PreviewModal = ({visible, imageObject, onPressClose, onSelectImage}) => {
  return (
    <Modal
      onRequestClose={onPressClose}
      visible={visible}
      statusBarTranslucent
      transparent>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={onPressClose}
          style={[styles.tickContainer, {alignSelf: 'flex-end', width: '10%'}]}>
          <Image
            style={[styles.inheritTick, {height: '50%', width: '50%'}]}
            source={icons.close}
          />
        </TouchableOpacity>
        <View style={styles.flexView}>
          <Image style={styles.image} source={{uri: imageObject?.uri}} />
          <TouchableOpacity
            onPress={onSelectImage}
            style={styles.tickContainer}>
            <Image style={styles.inheritTick} source={icons.tick} />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default PreviewModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: vh * 4,
    backgroundColor: COLORS.pureBlack,
  },
  flexView: {
    flex: 1,
  },
  image: {
    height: '80%',
    resizeMode: 'contain',
    width: '100%',
  },
  button: {
    width: '90%',
    alignSelf: 'center',
  },
  tickContainer: {
    alignSelf: 'center',
    height: '5%',
    width: vw * 12,
  },
  inheritTick: {
    tintColor: COLORS.white,
    width: '90%',
    height: '90%',
    resizeMode: 'contain',
  },
});
