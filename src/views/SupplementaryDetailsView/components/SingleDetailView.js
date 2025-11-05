import React from 'react';
import {View} from 'react-native';
import styles from '../styles';
import {InterMedium, InterSemiBold} from '../../../components';

const SingleDetailsView = ({
  premium,
  terms,
  status,
  name,
  coveredAmount,
  sno,
}) => {
  return (
    <View style={styles.detailContainer}>
      <InterSemiBold style={styles.headingText} name={`SUPPLEMENTARY ${sno}`} />
      <View style={styles.row}>
        <InterSemiBold style={styles.labelText} name={'Rider Name:'} />
        <InterMedium name={name} style={[styles.labelText, styles.valueText]} />
      </View>
      <View style={styles.row}>
        <InterSemiBold style={styles.labelText} name={'Rider Premimum:'} />
        <InterMedium
          name={premium}
          style={[styles.labelText, styles.valueText]}
        />
      </View>
      <View style={styles.row}>
        <InterSemiBold style={styles.labelText} name={'Rider Term:'} />
        <InterMedium
          name={terms}
          style={[styles.labelText, styles.valueText]}
        />
      </View>
      <View style={styles.row}>
        <InterSemiBold style={styles.labelText} name={'Status'} />
        <InterMedium
          name={status}
          style={[styles.labelText, styles.valueText]}
        />
      </View>
      <View style={styles.borderedLine} />
      <View style={styles.row}>
        <InterSemiBold style={styles.labelText} name={'Sum Assured:'} />
        <InterMedium
          name={coveredAmount + '/-'}
          style={[styles.labelText, styles.valueText]}
        />
      </View>
    </View>
  );
};
export default SingleDetailsView;
