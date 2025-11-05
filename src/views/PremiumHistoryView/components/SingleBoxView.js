import React from 'react';
import {View} from 'react-native';
import {InterBold, InterMedium, InterRegular} from '../../../components';
import styles from '../styles';

const SingleBoxView = ({
  label,
  value,
  text,
  backgroundColor,
  borderColor,
  singleBoxViewStyle,
}) => {
  return (
    <View
      style={[
        styles.boxView,
        {
          backgroundColor: backgroundColor,
          borderWidth: 0.73,
          borderColor: borderColor,
        },
        singleBoxViewStyle,
      ]}>
      <InterRegular style={styles.label} name={label} />
      <InterBold style={styles.value} name={value} />
      <InterMedium style={styles.text} name={text} />
    </View>
  );
};
export default SingleBoxView;
