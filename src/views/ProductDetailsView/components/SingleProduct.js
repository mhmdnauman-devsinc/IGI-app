import React from 'react';
import {View} from 'react-native';
import styles from '../styles';
import {InterRegular, InterSemiBold} from '../../../components';
import {vh} from '../../../utils';

const SingleProduct = ({
  productName,
  backgroundColor,
  index,
  cashValue,
  policyNumber,
  basicPremiumAmount,
  ridersPremiumAmount,
  modeOfPayment,
  maturityDate,
  premiumPayingTerm,
  nextDueDate,
  loan,
  partialSurrender,
  company,
}) => {
  return (
    <View style={[styles.seprator, index == 0 && {marginTop: vh}]}>
      <View style={[styles.row]}>
        <InterSemiBold style={styles.label} name={'Product Name'} />
        <InterRegular
          numberOfLines={3}
          style={styles.value}
          name={productName ?? '-'}
        />
      </View>
      <View style={[styles.row, {backgroundColor}]}>
        <InterSemiBold
          style={styles.label}
          name={company == 'Takaful' ? 'PIA Value' : 'Cash Value'}
        />
        <InterRegular
          numberOfLines={3}
          style={styles.value}
          name={cashValue ?? '-'}
        />
      </View>
      <View style={[styles.row]}>
        <InterSemiBold
          style={styles.label}
          name={company == 'Takaful' ? 'Membership Number' : 'Policy Number'}
        />
        <InterRegular
          numberOfLines={3}
          style={styles.value}
          name={policyNumber ?? '-'}
        />
      </View>
      {/* <View style={[styles.row, {backgroundColor}]}>
        <InterSemiBold
          style={styles.label}
          name={
            company == 'Takaful'
              ? 'Total Contribution Amount'
              : 'Total Premium Amount'
          }
        />
        <InterRegular
          numberOfLines={3}
          style={styles.value}
          name={totalPremiumAmount ?? '-'}
        />
      </View> */}
      <View style={[styles.row, {backgroundColor}]}>
        <InterSemiBold
          style={styles.label}
          name={
            company == 'Takaful'
              ? 'Basic Contribution Amount'
              : 'Basic Premium Amount'
          }
        />
        <InterRegular
          numberOfLines={3}
          style={styles.value}
          name={basicPremiumAmount ?? '-'}
        />
      </View>
      <View style={[styles.row]}>
        <InterSemiBold
          style={styles.label}
          name={
            company == 'Takaful'
              ? 'Rider Contribution Amount'
              : 'Rider Premium Amount'
          }
        />
        <InterRegular
          numberOfLines={3}
          style={styles.value}
          name={ridersPremiumAmount ?? '-'}
        />
      </View>
      <View style={[styles.row, {backgroundColor}]}>
        <InterSemiBold style={styles.label} name={'Mode of Payment'} />
        <InterRegular
          numberOfLines={3}
          style={styles.value}
          name={modeOfPayment ?? '-'}
        />
      </View>
      <View style={[styles.row]}>
        <InterSemiBold style={styles.label} name={'Maturity Date'} />
        <InterRegular
          numberOfLines={3}
          style={styles.value}
          name={maturityDate ?? '-'}
        />
      </View>
      {/* <View style={[styles.row]}>
        <InterSemiBold style={styles.label} name={'Elective Maturity Date'} />
        <InterRegular
          numberOfLines={3}
          style={styles.value}
          name={electiveMaturityDate ?? '-'}
        />
      </View> */}
      <View style={[styles.row, {backgroundColor}]}>
        <InterSemiBold
          style={styles.label}
          name={
            company == 'Takaful'
              ? 'Contribution Paying Terms'
              : 'Premium Paying Terms'
          }
        />
        <InterRegular
          numberOfLines={3}
          style={styles.value}
          name={premiumPayingTerm ?? '-'}
        />
      </View>
      {/* <View style={[styles.row]}>
        <InterSemiBold style={styles.label} name={'Due Date'} />
        <InterRegular
          numberOfLines={3}
          style={styles.value}
          name={nextDueDate ?? '-'}
        />
      </View> */}
      {/* <View style={[styles.row, {backgroundColor}]}>
        <InterSemiBold style={styles.label} name={'Partial Surrender'} />
        <InterRegular
          numberOfLines={3}
          style={styles.value}
          name={partialSurrender ?? '-'}
        />
      </View> */}
      {/* {company !== 'Takaful' && (
        <View style={[styles.row]}>
          <InterSemiBold style={styles.label} name={'Loan'} />
          <InterRegular
            numberOfLines={3}
            style={styles.value}
            name={loan ?? '-'}
          />
        </View>
      )} */}
      {/* <TouchableOpacity
        disabled={!duplicatePolicyDocuments}
        onPress={() => openPdf(duplicatePolicyDocuments)}
        style={[styles.row, {backgroundColor}]}>
        <InterSemiBold
          style={styles.label}
          name={'Duplicate Policy Documents'}
        />
        {duplicatePolicyDocuments ? (
          <>
            <InterRegular
              numberOfLines={3}
              style={[styles.value, {width: '30%'}]}
              name={
                duplicatePolicyDocuments
                  ? duplicatePolicyDocuments?.split('/')?.length > 0
                    ? duplicatePolicyDocuments?.split('/')[
                        duplicatePolicyDocuments?.split('/')?.length - 1
                      ]
                    : duplicatePolicyDocuments
                  : '--'
              }
            />
            <Image style={styles.downloadIcon} source={icons.download} />
          </>
        ) : (
          <InterRegular
            numberOfLines={1}
            style={[styles.value, {width: '30%'}]}
            name={'--'}
          />
        )}
      </TouchableOpacity>
      <TouchableOpacity
        disabled={!quarterStatement}
        onPress={() => openPdf(quarterStatement)}
        style={[styles.row]}>
        <InterSemiBold style={styles.label} name={'Quarter Statement'} />
        {quarterStatement ? (
          <>
            <InterRegular
              numberOfLines={3}
              style={[styles.value, {width: '30%'}]}
              name={
                quarterStatement
                  ? quarterStatement?.split('/')?.length > 0
                    ? quarterStatement?.split('/')[
                        quarterStatement?.split('/')?.length - 1
                      ]
                    : quarterStatement
                  : '--'
              }
            />
            <Image style={styles.downloadIcon} source={icons.download} />
          </>
        ) : (
          <InterRegular
            numberOfLines={1}
            style={[styles.value, {width: '30%'}]}
            name={'--'}
          />
        )}
      </TouchableOpacity> */}
    </View>
  );
};
export default SingleProduct;
