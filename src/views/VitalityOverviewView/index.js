/* eslint-disable react-native/no-inline-styles */
/* eslint-disable no-undef */
import React, {Fragment} from 'react';
import {ScrollView, View} from 'react-native';
import styles from './style';
import {icons} from '../../assets';
import {
  DownloadApp,
  InterBold,
  InterRegular,
  InterSemiBold,
} from '../../components';

import PolicyDetailCard from './Components/PolicyDetailCard';
import VoucherCard from './Components/VoucherCard';
import Loader from '../../components/Loader';
import {formatCurrency, getYear} from '../../utils';

const VitalityOverviewView = ({
  vouchers,
  financialStatusCards,
  vitailityData,
  loading,
  selectedPolicyObject,
}) => {
  return (
    <ScrollView style={styles.container}>
      {loading ? (
        <Loader />
      ) : (
        <View style={styles.paddingView}>
          <InterBold
            style={styles.headingText}
            name={'Improving people’s health through its'}
          />
          <InterBold
            name={`Shared Value ${
              selectedPolicyObject?.company === 'Takaful'
                ? 'Takaful '
                : 'Insurance '
            }model.`}
            style={styles.headingTextRed}
          />
          <InterSemiBold
            style={styles.detailText}
            name={
              'It rewards members for healthy behaviors stay active, track health, and get rewarded.'
            }
          />
          <View style={styles.policyDetailsContainer}>
            <InterBold
              style={styles.PolicyHeading}
              name={
                selectedPolicyObject?.company === 'Takaful'
                  ? 'Membership Details'
                  : 'Policy Details'
              }
            />

            <View style={styles.policyCard}>
              <PolicyDetailCard
                icon={icons.policyNumber}
                label={
                  selectedPolicyObject?.company === 'Takaful'
                    ? 'Membership No'
                    : 'Policy No'
                }
                value={vitailityData?.policyNo ?? '--'}
              />
              <PolicyDetailCard
                icon={icons.customerNumber}
                label={'Customer No'}
                value={vitailityData?.customerName ?? '--'}
              />
              <PolicyDetailCard
                icon={icons.city}
                label={'City'}
                value={vitailityData?.city ?? '--'}
              />
            </View>

            <View style={styles.policyDetailCard}>
              <View style={styles.left}>
                <InterRegular
                  style={styles.policyDetailCardText}
                  name={'Party ID:'}
                />
                <InterRegular
                  style={styles.policyDetailCardText}
                  name={'Product Name:'}
                />
                <InterRegular
                  style={styles.policyDetailCardText}
                  name={'CNIC No'}
                />
              </View>

              <View style={styles.right}>
                <InterBold
                  style={styles.policyDetailCardTextRight}
                  name={vitailityData?.partyID ?? '--'}
                />
                <InterBold
                  style={styles.policyDetailCardTextRight}
                  name={vitailityData?.productName ?? '--'}
                />
                <InterBold
                  style={styles.policyDetailCardTextRight}
                  name={vitailityData?.cnicNo ?? '--'}
                />
              </View>
            </View>
            <View style={styles.policyDetailCard}>
              <View style={styles.left}>
                <InterRegular
                  style={styles.policyDetailCardText}
                  name={
                    selectedPolicyObject?.company === 'Takaful'
                      ? 'Date of Memebership Issuance'
                      : 'Date of Policy Issuance:'
                  }
                />
                <InterRegular
                  style={styles.policyDetailCardText}
                  name={'Vitality Overall Status:'}
                />
                <InterRegular
                  style={styles.policyDetailCardText}
                  name={'Vitality Current Status:'}
                />

                <InterRegular
                  style={styles.policyDetailCardText}
                  name={'Vitality Enrollment Date:'}
                />
              </View>

              <View style={styles.right}>
                <InterBold
                  style={styles.policyDetailCardTextRight}
                  name={vitailityData?.dateOfPolicyIssuance}
                />
                <InterBold
                  style={styles.policyDetailCardTextRight}
                  name={vitailityData?.overallStatusCurrentYear}
                />
                <InterBold
                  style={styles.policyDetailCardTextRight}
                  name={vitailityData?.currentStatus}
                />
                <InterBold
                  style={styles.policyDetailCardTextRight}
                  name={vitailityData?.vitalityEnrollementDate}
                />
              </View>
            </View>
          </View>
          {/* <InterBold
            style={styles.statusYearText}
            name={'Overall Status by year'}
          />

          <View style={styles.statusYearCard}>
            {statusYears.map((status, index) => (
              <StatusYearCard
                key={index}
                label={status?.label}
                value={status?.value}
                icon={status?.icon}
              />
            ))}
          </View> */}
          <InterBold
            name={'Vouchers & Rewards'}
            style={styles.voucherRewards}
          />
          {vouchers?.map((voucher, index) => (
            <VoucherCard
              key={index}
              icon={voucher.icon}
              text={voucher.text}
              textBold={voucher.textBold}
            />
          ))}
          {vitailityData?.integratedBenefitsList?.length > 0 &&
            vitailityData?.integratedBenefitsList?.filter(
              record => record?.value !== 0,
            )?.length > 0 && (
              <Fragment>
                <InterBold
                  style={styles.benefitCriteria}
                  name="Integrated Benefit"
                />
                <View style={styles.earnedBenefitView}>
                  <View style={styles.spaceBetweenRow}>
                    <InterBold style={styles.earnedHeading} name="Year" />
                    <InterBold style={styles.earnedHeading} name="Amount" />
                  </View>

                  {vitailityData?.integratedBenefitsList?.length > 0 &&
                    vitailityData?.integratedBenefitsList
                      ?.filter(record => record?.value !== 0)
                      .map((row, index) => (
                        <View key={index} style={styles.spaceBetweenRow}>
                          <InterSemiBold
                            style={styles.earnedLabels}
                            name={getYear(row?.key)}
                          />
                          <InterSemiBold
                            style={styles.earnedLabels}
                            name={formatCurrency(row?.value)}
                          />
                        </View>
                      ))}
                </View>
              </Fragment>
            )}
          {vitailityData?.totalIntegratedBenefitEarned && (
            <InterBold
              style={styles.totalEarnedText}
              name={`Total Earned:${formatCurrency(
                vitailityData?.totalIntegratedBenefitEarned,
              )}`}
            />
          )}

          <InterBold style={styles.financialStatus} name={'Financial Status'} />
          {financialStatusCards?.map((voucher, index) => {
            return (
              <VoucherCard
                key={index}
                icon={voucher?.icon}
                text={voucher?.text}
                textBold={voucher?.textBold}
              />
            );
          })}
          <DownloadApp />
        </View>
      )}
    </ScrollView>
  );
};

export default VitalityOverviewView;
