import React from 'react';
import {StyleSheet, View} from 'react-native';
import {COLORS, vh, vw} from '../../../utils';
import {InterRegular, InterSemiBold} from '../../../components';

const SingleRequestLog = ({
  voucherCode,
  voucherDescription,
  voucherPartnerName,
  voucherStatus,
  voucherValue,
  voucherStartDate,
  voucherExpiryDate,
}) => {
  return (
    <View style={styles.detailsView}>
      <View style={[styles.row, styles.marginTop]}>
        <View style={styles.equalAlginView}>
          <InterSemiBold style={styles.label} name={'Voucher Code'} />
          <InterRegular style={styles.value} name={voucherCode ?? '--'} />
        </View>
        <View style={styles.equalAlginView}>
          <InterSemiBold style={styles.label} name={'Voucher Description'} />
          <InterRegular
            style={styles.value}
            name={voucherDescription ?? '--'}
          />
        </View>
      </View>

      <View style={[styles.row, styles.marginTop]}>
        <View style={styles.equalAlginView}>
          <InterSemiBold style={styles.label} name={'Partner Name'} />
          <InterRegular
            style={styles.value}
            name={voucherPartnerName ?? '--'}
          />
        </View>
        <View style={styles.equalAlginView}>
          <InterSemiBold style={styles.label} name={'Voucher Value'} />
          <InterRegular style={styles.value} name={voucherValue ?? '--'} />
        </View>
      </View>

      <View style={[styles.row, styles.marginTop]}>
        <View style={styles.equalAlginView}>
          <InterSemiBold style={styles.label} name={'Voucher Status'} />
          <InterRegular style={styles.value} name={voucherStatus ?? '--'} />
        </View>
        <View style={styles.equalAlginView}>
          <InterSemiBold style={styles.label} name={'Voucher Start Date'} />
          <InterRegular style={styles.value} name={voucherStartDate ?? '--'} />
        </View>
      </View>

      <View style={[styles.equalAlginView, styles.marginTop]}>
        <InterSemiBold style={styles.label} name={'Voucher Expiry Date'} />
        <InterRegular style={styles.value} name={voucherExpiryDate ?? '--'} />
      </View>
    </View>
  );
};

export default SingleRequestLog;

const styles = StyleSheet.create({
  detailsView: {
    paddingVertical: vh * 1.5,
    paddingHorizontal: vw * 3,
    marginTop: vh * 2,
    borderRadius: vw * 2,
    backgroundColor: COLORS.white,
    shadowColor: COLORS.pureBlack,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  statusView: {
    alignSelf: 'flex-end',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: vw * 3,
    width: vw * 23,
    height: vh * 3.5,
  },
  statusText: {
    color: COLORS.white,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
  },
  equalAlginView: {
    width: '50%',
  },
  label: {
    fontSize: vh * 1.6,
    textAlign: 'left',
  },
  value: {
    marginTop: vh * 0.5,
    textAlign: 'left',
  },
  marginTop: {
    marginTop: vh * 1.5,
  },
});
