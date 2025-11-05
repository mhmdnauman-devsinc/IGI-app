import React from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {icons} from '../../../assets';
import {COLORS, vh, vw} from '../../../utils';
import {InterMedium, InterRegular} from '../../../components';
import moment from 'moment';

const SingleViewAndDownload = ({onPressDownload, onPressView}) => {
  return (
    <View style={styles.policyContainer}>
      <View style={styles.row}>
        <Image style={styles.pdfIcon} source={icons.pdf} />
        <InterMedium
          style={[styles.policyNameDescription, {width: '55%'}]}
          name={'Premium Confirmation Letter'}
        />
        <View style={[styles.row, {width: '40%'}]}>
          <Image style={styles.calender} source={icons.calender2} />
          <InterMedium
            style={styles.updatedText}
            name={`Last Update ${moment().format('DD MMM YYYY ')}`}
          />
        </View>
      </View>

      <View style={styles.descriptionContainer}>
        <InterMedium style={styles.description} name="Description:" />
        <InterRegular
          style={styles.descriptionText}
          name={
            'We are pleased to confirm the issuance of your Premium Insurance Policy, This policy offers comprehensive coverage and peace of mind, tailored to your needs.'
          }
        />
        <View style={[styles.row, {marginTop: vh}]}>
          <TouchableOpacity onPress={onPressDownload} style={styles.simpleRow}>
            <Image style={styles.inheritStyles} source={icons.upload} />
            <InterRegular style={styles.viewText} name={'Download'} />
          </TouchableOpacity>
          <TouchableOpacity onPress={onPressView} style={styles.simpleRow}>
            <Image
              style={[styles.inheritStyles, {marginLeft: vw * 2}]}
              source={icons.view}
            />
            <InterRegular style={styles.viewText} name={'View'} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SingleViewAndDownload;

const styles = StyleSheet.create({
  policyContainer: {
    paddingVertical: vh,
    marginVertical: vh,
    paddingHorizontal: vw * 3,
    borderRadius: vw * 2,
    borderWidth: 1,
    borderColor: COLORS.gray + '88',
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  pdfIcon: {
    height: vh * 4,
    width: '10%',
    resizeMode: 'contain',
  },
  policyNameDescription: {
    textAlign: 'left',
    marginLeft: '2%',
    width: '78%',
    fontSize: vh * 1.6,
  },
  arrowDownView: {
    width: '10%',
  },
  arrowDownIcon: {
    width: '100%',
    height: vh,
    resizeMode: 'contain',
  },
  descriptionContainer: {
    marginTop: vh,
  },
  description: {
    fontSize: vh * 1.4,
    textAlign: 'left',
  },
  descriptionText: {
    textAlign: 'left',
    marginTop: vh * 0.5,
  },
  bottomView: {
    height: '30%',
    widh: '20%',
  },
  iconContainer: {
    height: vh * 4,
    width: vw * 5,
  },
  inheritStyles: {
    height: vh * 2.5,
    width: vw * 5,
    resizeMode: 'contain',
  },
  simpleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calender: {
    width: '30%',
    height: vh * 2,
    resizeMode: 'contain',
  },
  updatedText: {
    textAlign: 'left',
    width: '60%',
  },
  backgroundImage: {
    width: '100%',
  },
  viewText: {
    marginLeft: vw,
  },
});
