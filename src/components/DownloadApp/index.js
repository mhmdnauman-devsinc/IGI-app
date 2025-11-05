import React from 'react';
import {Image, Linking, StyleSheet, TouchableOpacity, View} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
import {InterBold} from '..';
import {images} from '../../assets';

const DownloadApp = ({label, playStoreLink, appStoreLink}) => {
  const openPlayStore = () => {
    Linking.openURL(
      playStoreLink
        ? playStoreLink
        : 'https://play.google.com/store/apps/details?id=com.vitalityactive.igi',
    );
  };
  const openAppStore = () => {
    Linking.openURL(
      appStoreLink
        ? appStoreLink
        : 'https://apps.apple.com/us/app/igi-life-vitality/id1398273780',
    );
  };
  return (
    <View style={styles.padding}>
      <View style={styles.simpleRow}>
        <InterBold style={styles.heading} name={'Download'} />
        <InterBold
          style={[styles.heading, {color: COLORS.termsLink}]}
          name={label ? label : 'IGI Life Vitality'}
        />
      </View>
      <View style={styles.box}>
        <TouchableOpacity onPress={openPlayStore}>
          <Image
            style={[styles.appIcon, {marginRight: vh}]}
            source={images.googlePlay}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={openAppStore}>
          <Image style={styles.appIcon} source={images.appStore} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DownloadApp;

const styles = StyleSheet.create({
  simpleRow: {
    flexDirection: 'row',
    alignSelf: 'center',
  },
  padding: {
    paddingTop: vh * 4,
    paddingBottom: vh * 6,
  },
  heading: {
    fontSize: vw * 4.5,
    paddingBottom: vw,
  },
  appIcon: {
    height: vh * 5.5,
    width: vw * 39,
    resizeMode: 'contain',
  },
  box: {
    flexDirection: 'row',
    alignSelf: 'center',
  },
});
