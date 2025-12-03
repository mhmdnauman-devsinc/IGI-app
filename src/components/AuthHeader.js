import React from 'react';
import {View, ImageBackground, Image, StyleSheet} from 'react-native';
import {images} from '../assets';
import {vw, vh} from '../utils';

const AuthHeader = () => {
  return (
    <View style={styles.headerContainer}>
      <ImageBackground
        source={images.generalAuthHeader}
        style={styles.headerBackground}
        imageStyle={styles.headerBackgroundImage}>
        <Image
          source={images.generalAuthHeaderOverlay}
          style={styles.headerOverlay}
        />
        <View style={styles.logoContainer}>
          <Image source={images.igiLifeGeneral} style={styles.logo} />
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    position: 'relative',
  },
  headerBackground: {
    height: vh * 35,
    marginTop: -vh * 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerBackgroundImage: {
    resizeMode: 'cover',
  },
  headerOverlay: {
    position: 'absolute',
    top: 45,
    left: 0,
    width: vw * 58,
    height: vh * 20,
    resizeMode: 'cover',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: vw * 40,
    height: vh * 8,
    resizeMode: 'contain',
  },
});

export default AuthHeader;
