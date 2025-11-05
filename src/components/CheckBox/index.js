import React, {useState} from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
import {icons} from '../../assets';
import {InterBold, InterRegular} from '..';

const CheckBox = ({
  containerStyle,
  text,
  textStyle,
  onPressCheckBox,
  textPart1,
  textPart2,
  onPressPart2,
  isHyperLink = false,
}) => {
  const [agreed, setAgreed] = useState(false);

  return (
    <View style={[styles.row, containerStyle]}>
      <TouchableOpacity
        onPress={() => {
          onPressCheckBox(isHyperLink ? !agreed : !agreed ? 'Yes' : 'No');
          setAgreed(!agreed);
        }}
        style={[
          styles.checkBoxView,
          agreed && {backgroundColor: COLORS.buttonColor},
        ]}>
        {agreed && <Image style={styles.tickIcon} source={icons.tick} />}
      </TouchableOpacity>
      {isHyperLink ? (
        <View style={styles.simpleRow}>
          <InterRegular style={styles.part1Text} name={textPart1} />
          <TouchableOpacity onPress={onPressPart2}>
            <InterBold style={styles.part2Text} name={textPart2} />
          </TouchableOpacity>
        </View>
      ) : (
        <InterRegular style={[styles.agreeText, textStyle]} name={text} />
      )}
    </View>
  );
};
export default CheckBox;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    width: '100%',
  },
  simpleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkBoxView: {
    height: vh * 2.2,
    width: vw * 4.5,
    borderRadius: vw,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.buttonColor,
  },
  agreeText: {
    textAlign: 'left',
    marginLeft: vw * 2,
  },
  tickIcon: {
    width: '60%',
    height: '60%',
    resizeMode: 'contain',
    tintColor: COLORS.white,
  },
  part1Text: {
    marginLeft: vw * 2,
  },
  part2Text: {
    marginLeft: vw * 0.5,
    textDecorationLine: 'underline',
    color: COLORS.btn2Color,
  },
});
