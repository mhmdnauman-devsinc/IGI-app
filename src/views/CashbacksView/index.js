/* eslint-disable react-native/no-inline-styles */
import React, {Fragment} from 'react';
import {View, Image, ScrollView, TouchableOpacity} from 'react-native';
import styles from './styles';
import {icons, images} from '../../assets';
import {
  DownloadApp,
  InterBold,
  InterMedium,
  InterRegular,
  InterSemiBold,
} from '../../components';
import {formatCurrency, vh, vw} from '../../utils';
import FullScreenLoader from '../../components/FullScreenLoader';

const CashbacksView = ({
  cashbackData,
  loading,
  onPressArrowIcon,
  showHistory,
  onPressTerms,
}) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.paddingBottom}
      style={styles.container}>
      <Image style={styles.bannerImage} source={images.cashback} />
      <View showsVerticalScrollIndicator={false} style={styles.paddingView}>
        <View style={styles.offeredCashbackView}>
          <View style={styles.statusView}>
            <InterMedium style={styles.activeText} name={'Active'} />
          </View>
          <InterBold
            style={styles.offeredCashbackText}
            name="Up to PRK 60,000 Cashback"
          />
          <InterMedium
            style={styles.durationText}
            name="100% Cashback over 24 Months"
          />
        </View>
        <View style={styles.totalCashbackView}>
          <View style={styles.justifyContent}>
            <InterSemiBold
              style={styles.totalCashbackEearnedText}
              name="Total Cashback Earned"
            />
            <TouchableOpacity
              onPress={onPressArrowIcon}
              style={styles.arrowDownContainer}>
              <Image style={styles.dropDownArrow} source={icons.arrowDown} />
            </TouchableOpacity>
          </View>
          <InterSemiBold
            style={styles.earnedAmount}
            name={formatCurrency(cashbackData?.totalEarn)}
          />
        </View>
        {showHistory && (
          <Fragment>
            <InterSemiBold style={styles.headings} name="Cashback History" />
            <View style={styles.earnedBenefitView}>
              <View style={styles.spaceBetweenRow}>
                <InterBold style={styles.earnedHeading} name="Month/Year" />
                <InterBold
                  style={styles.earnedHeading}
                  name="Cashback Earned"
                />
              </View>
              {cashbackData?.cashbackHistories?.length > 0 &&
                cashbackData?.cashbackHistories.map((row, index) => (
                  <View key={index} style={styles.spaceBetweenRow}>
                    <InterSemiBold
                      style={styles.earnedLabels}
                      name={`${row?.formatMonth}`}
                    />
                    <InterSemiBold
                      style={styles.earnedLabels}
                      name={`${formatCurrency(row?.amount)}`}
                    />
                  </View>
                ))}
            </View>
          </Fragment>
        )}
        <View style={styles.totalCashbackView}>
          <InterBold
            style={styles.subHeadings}
            name={'Fitness Device Cashback'}
          />
          <View style={styles.simpleRow}>
            <Image style={styles.watch} source={images.watch} />
            <View>
              <InterSemiBold
                style={styles.deviceName}
                name="Smart Fitness Device"
              />
              <InterRegular
                style={styles.trackActivity}
                name={'Track Your activity, earn rewards'}
              />
            </View>
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.justifyContent}>
              <InterMedium style={styles.rangeText} name={'0 - 1,499 points'} />
              <InterBold style={styles.percentageText} name={'0%'} />
            </View>
            <View style={styles.progressColor} />
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.justifyContent}>
              <InterMedium
                style={styles.rangeText}
                name={'1,599 - 1,999 points'}
              />
              <InterBold style={styles.percentageText} name={'25%'} />
            </View>
            <View style={styles.progressColor}>
              <View style={[styles.coveredView, {width: '25%'}]} />
            </View>
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.justifyContent}>
              <InterMedium
                style={styles.rangeText}
                name={'2,000 - 2,999 points'}
              />
              <InterBold style={styles.percentageText} name={'50%'} />
            </View>
            <View style={styles.progressColor}>
              <View style={[styles.coveredView, {width: '50%'}]} />
            </View>
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.justifyContent}>
              <InterMedium style={styles.rangeText} name={'3,000 + points'} />
              <InterBold style={styles.percentageText} name={'100%'} />
            </View>
            <View style={styles.progressColor}>
              <View style={styles.coveredView} />
            </View>
          </View>
        </View>

        <View style={[styles.totalCashbackView, {paddingLeft: vw * 6}]}>
          <InterSemiBold style={styles.rangeText} name="How it Works" />
          <InterRegular
            style={styles.earnMonthlyText}
            name="Earn monthly cashback for getting active."
          />
          <InterRegular
            style={styles.earnMonthlyText}
            name="Bring your own device to activate your cashback reward."
          />
          <InterRegular
            style={styles.earnMonthlyText}
            name="Device rewards start on the first day of the following month once you’ve brought your device."
          />
          <View style={styles.horizontlPadding} />
          <View style={[styles.simpleRow, styles.borderView]}>
            <View>
              <Image
                source={icons.purchaseDevice}
                style={styles.purchaseDevice}
              />
              <InterMedium name={'Purchase\nDevice'} />
            </View>

            <InterRegular style={styles.operator} name={'+'} />
            <View>
              <Image
                source={icons.physicalActivity}
                style={styles.purchaseDevice}
              />
              <InterMedium name={'Physical activity\nand fitness'} />
            </View>
            <InterRegular style={styles.operator} name={'='} />
            <View>
              <Image
                source={icons.cashbackReturn}
                style={styles.purchaseDevice}
              />
              <InterMedium name={'Earn\nCashback'} />
            </View>
          </View>
          <InterSemiBold
            style={[styles.rangeText, {marginTop: vh * 2}]}
            name="Get active and earn cashback"
          />
          <View style={[styles.simpleRow, {marginTop: vh * 2}]}>
            <Image source={icons.cash} style={styles.smallIcon} />
            <InterMedium
              name={'Get up to 100% cashback'}
              style={styles.pointsText}
            />
          </View>
          <View style={styles.simpleRow}>
            <Image source={icons.calender} style={styles.smallIcon} />
            <InterMedium
              name={'24-month commitment'}
              style={styles.pointsText}
            />
          </View>
          <InterRegular
            style={styles.pointsText}
            name={
              '\nCashback is calculated based on your monthly activity points.\n'
            }
          />
          <InterRegular
            style={styles.pointsText}
            name={
              'For individual Life policyholders, cashback will be credited to your IGI Life Investment Account. Please refer to the terms and conditions for further information.\n'
            }
          />
          <InterRegular
            style={styles.pointsText}
            name={
              'Cashback is usually paid in the month of following your achieved cashback progress.'
            }
          />
        </View>
      </View>
      <TouchableOpacity onPress={() => onPressTerms()}>
        <InterMedium style={styles.terms} name={'Terms & Conditions'} />
      </TouchableOpacity>
      <DownloadApp />
      <FullScreenLoader loading={loading} />
    </ScrollView>
  );
};

export default CashbacksView;
