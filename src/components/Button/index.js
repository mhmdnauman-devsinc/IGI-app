import React from 'react';
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
import {InterSemiBold} from '..';
import {icons} from '../../assets';
const Button = ({
  name,
  onPress,
  textStyle,
  showNextIcon,
  containerStyle,
  loaderColor,
  loaderSize,
  loading,
  showLeftIcon,
  leftIcon,
  numberOfLines,
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      disabled={loading || disabled}
      onPress={onPress}
      style={[
        styles.container,
        containerStyle,
        disabled && {backgroundColor: COLORS.disabled},
      ]}>
      <View style={styles.row}>
        {showLeftIcon && <Image style={styles.leftIcon} source={leftIcon} />}
        {loading ? (
          <ActivityIndicator
            color={loaderColor ? loaderColor : COLORS.white}
            size={loaderSize ? loaderSize : 'small'}
          />
        ) : (
          <InterSemiBold style={[styles.buttonName, textStyle]} name={name} numberOfLines={numberOfLines}/>
        )}
        {showNextIcon && <Image style={styles.leftIcon} source={icons.next} />}
      </View>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  container: {
    marginTop: vh * 2,
    width: '100%',
    borderRadius: vw * 2,
    height: vh * 7,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.buttonColor,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  buttonName: {
    fontSize: vh * 1.6,
    color: COLORS.white,
  },
  nextIcon: {
    height: vw * 6,
    width: vw * 6,
    marginLeft: vw * 2,
    resizeMode: 'contain',
  },
  leftIcon: {
    height: vw * 5,
    width: vw * 5,
    marginRight: vw * 2,
    resizeMode: 'contain',
  },
});
