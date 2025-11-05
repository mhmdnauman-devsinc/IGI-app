/* eslint-disable react-native/no-inline-styles */
/* eslint-disable no-undef */
import React, {Fragment} from 'react';
import {Image, ScrollView, View} from 'react-native';
import styles from './styles';
import {icons, images} from '../../assets';
import {
  DownloadApp,
  InterBold,
  InterRegular,
  InterSemiBold,
  Table,
} from '../../components';
import {SingleStatusCard} from './components';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS, formatCurrency} from '../../utils';
import FullScreenLoader from '../../components/FullScreenLoader';

const IntegratedBenefitsView = ({
  header,
  data,
  vitalityStatus,
  loading,
  calculateEarnedBenefitsSum,
}) => {
  const status = vitalityStatus?.current?.currentStatus?.toLowerCase();
  return (
    <ScrollView style={styles.container}>
      <Image style={styles.bannerImage} source={images.integratedBenefits} />
      <View style={styles.paddingView}>
        <InterRegular
          style={styles.infoText}
          name={
            "With IGI Life Vitality, we're committed to enhancing your long-term financial well-being. Our Integrated Benefit is a unique feature that rewards your commitment to a healthier lifestyle. At every 5th anniversary of your IGI Life Vitality Integrated Policy, an additional percentage of your premium is added to your Account Value as the Vitality Integrated Benefit, subject to its terms and conditions. This benefit grows annually, driven by your IGI Life Vitality status, and combines with the Face Amount Multiple to provide substantial rewards at five-year intervals. It's our way of ensuring that your dedication to health not only leads to a healthier life but also secures your financial future."
          }
        />

        {vitalityStatus?.statusHistory?.length > 0 &&
          !vitalityStatus?.statusHistory[0]?.benefitsNotExist && (
            <Fragment>
              <InterBold
                style={styles.benefitCriteria}
                name="Benefit Criteria"
              />
              <Table tbody={data} thead={header} />
              <InterBold
                style={styles.benefitCriteria}
                name={`Disbursed Benefits (${
                  calculateEarnedBenefitsSum() > 0
                    ? formatCurrency(calculateEarnedBenefitsSum())
                    : 'O PKR'
                })`}
              />

              <View style={styles.earnedBenefitView}>
                <View style={styles.spaceBetweenRow}>
                  <InterBold style={styles.earnedHeading} name="Year" />
                  <InterBold style={styles.earnedHeading} name="Amount" />
                </View>
                {vitalityStatus?.statusHistory?.length > 0 &&
                  vitalityStatus?.statusHistory
                    ?.filter(record => record?.amount !== 0)
                    .map((row, index) => (
                      <View key={index} style={styles.spaceBetweenRow}>
                        <InterSemiBold
                          style={styles.earnedLabels}
                          name={row?.year}
                        />
                        <InterSemiBold
                          style={styles.earnedLabels}
                          name={
                            row?.amount ? formatCurrency(row?.amount) : 'PKR 0'
                          }
                        />
                      </View>
                    ))}
              </View>
            </Fragment>
          )}
        {vitalityStatus && (
          <Fragment>
            <InterBold style={styles.benefitCriteria} name="Vitality Status" />
            <View style={[styles.earnedBenefitView, styles.statusContainer]}>
              <InterBold
                style={[styles.benefitCriteria, {marginBottom: 0}]}
                name="Current Vitality Status"
              />
              <Image
                source={icons[status || 'bronze']}
                style={styles.mainBadge}
              />
              <InterBold
                style={styles.earnedHeading}
                name={vitalityStatus?.current?.currentStatus}
              />

              <InterBold
                style={[styles.benefitCriteria, {marginTop: 0}]}
                name={`${vitalityStatus?.current?.currentPoints} Points`}
              />

              <View style={styles.gradientBar}>
                <View style={styles.progressBar}>
                  <LinearGradient
                    colors={[COLORS.lightBlue, COLORS.btn2Color]}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    style={{
                      width:
                        parseFloat(vitalityStatus?.current?.currentPoints) >
                        30000
                          ? '100%'
                          : `${
                              (parseFloat(
                                vitalityStatus?.current?.currentPoints,
                              ) /
                                30000) *
                              100
                            }%`,
                    }}
                  />
                </View>
                <View style={styles.dividerLine} />
                <View style={[styles.dividerLine, {left: '50%'}]} />
                <View style={[styles.dividerLine, {left: '75%'}]} />
              </View>

              <View style={styles.statusCardRow}>
                <SingleStatusCard
                  status="Bronze"
                  points={0}
                  badge={icons.bronze}
                  isActive={status === 'bronze'}
                />
                <SingleStatusCard
                  status="Silver"
                  points={10000}
                  badge={icons.silver}
                  isActive={status === 'silver'}
                />
                <SingleStatusCard
                  status="Gold"
                  points={20000}
                  badge={icons.gold}
                  isActive={status === 'gold'}
                />
                <SingleStatusCard
                  status="Platinum"
                  points={30000}
                  badge={icons.platinum}
                  isActive={status === 'platinum'}
                />
              </View>
            </View>
          </Fragment>
        )}

        {vitalityStatus?.statusHistory?.length > 0 &&
          !vitalityStatus?.statusHistory[0]?.benefitsNotExist && (
            <Fragment>
              <InterBold style={styles.benefitCriteria} name="Status History" />

              <View style={styles.earnedBenefitView}>
                <View style={styles.spaceBetweenRow}>
                  <InterBold style={styles.earnedHeading} name="Year" />
                  <InterBold style={styles.earnedHeading} name="Status" />
                </View>
                {vitalityStatus?.statusHistory?.map((row, index) => (
                  <View key={index} style={styles.spaceBetweenRow}>
                    <InterSemiBold
                      style={styles.earnedLabels}
                      name={row?.year}
                    />
                    <View style={styles.simpleRow}>
                      <InterSemiBold
                        style={styles.earnedLabels}
                        name={row?.vitalityStatus}
                      />
                      <Image
                        source={icons[row?.vitalityStatus?.toLowerCase()]}
                        style={styles.smallIcon}
                      />
                    </View>
                  </View>
                ))}
              </View>
            </Fragment>
          )}
      </View>

      <DownloadApp />
      <FullScreenLoader loading={loading} />
    </ScrollView>
  );
};

export default IntegratedBenefitsView;
