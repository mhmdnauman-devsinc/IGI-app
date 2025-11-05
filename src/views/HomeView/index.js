import React from 'react';
import {
  Animated,
  Image,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import styles from './styles';
import {icons, images} from '../../assets';
import {InterBold, InterRegular, InterSemiBold} from '../../components';
import SingleDashboardItem from './components/SingleDashboardItem';
import moment from 'moment';
import FullScreenLoader from '../../components/FullScreenLoader';
import {formatCurrency} from '../../utils';
import {SingleVitalityBenefit, VitalityCard} from './components';
import {Banner} from './components';

const HomeView = ({
  detailsArray,
  dashboardData,
  onPressMenuItem,
  name,
  loading,
  policyData,
  selectedPolicyObject,
  vitalityBenefits,
  vitalityCardData,
  flipCard,
  frontAnimatedStyle,
  backAnimatedStyle,
  isCardFlipped,
  showVitalityCard,
  cardHeight,
  onLayoutCard,
  vitalityMember,
  banners,
  isModalOpen,
  handleLinkClick,
  closeModal,
}) => {

  const renderItem = ({item, index}) => (
    <SingleDashboardItem
      onPressContainer={() => onPressMenuItem(item?.to, {value: item?.params})}
      key={index}
      icon={item?.icon}
      name={item?.name}
    />
  );
  const renderBenefits = ({item, index}) => (
    <SingleVitalityBenefit
      onPressMenu={() => onPressMenuItem(item?.to)}
      name={item?.name}
      icon={item?.icon}
      key={index}
    />
  );

  return (
    <View style={styles.container}>
      <Banner
        banners={banners}
        isModalOpen={isModalOpen}
        handleLinkClick={handleLinkClick}
        closeModal={closeModal}
        loading={loading}
      />
      <ImageBackground style={styles.homeHeader} source={images.header}>
        <View style={styles.spacingView}>
          <View style={{height: cardHeight || 500}}>
            {!isCardFlipped && (
              <Animated.View
                onLayout={onLayoutCard}
                style={[
                  styles.flipCard,
                  frontAnimatedStyle,
                  {
                    zIndex: isCardFlipped ? 0 : 1,
                  },
                ]}>
                <View
                  style={[
                    styles.simpleRow,
                    {justifyContent: 'space-between', width: '95%'},
                  ]}>
                  <View>
                    <InterBold style={styles.welcomeText} name={'Welcome,'} />
                    <InterBold
                      numberOfLines={2}
                      style={styles.welcomeText}
                      name={name}
                    />
                  </View>
                </View>
                <View style={[styles.detailsContainer, styles.marginTop]}>
                  {detailsArray?.map((details, index) => (
                    <InterRegular
                      numberOfLines={2}
                      key={index}
                      style={[
                        styles.fields,
                        index % 2 !== 0 && {marginLeft: '3%'},
                      ]}
                      name={`${details?.fieldName}: ${details?.value}`}
                    />
                  ))}
                </View>
                <View style={styles.row}>
                  <View style={styles.box}>
                    <View style={styles.simpleRow}>
                      <Image style={styles.boxIcons} source={icons.wallet} />
                      <View style={styles.left}>
                        <InterRegular
                          style={styles.boxTextSmall}
                          name={
                            selectedPolicyObject?.company === 'Takaful'
                              ? 'Basic Sum covered'
                              : 'Basic Face Amount'
                          }
                        />
                        <InterBold
                          style={styles.boxTextSmall}
                          name={`${
                            policyData?.sumInsure == 0
                              ? 'N/A'
                              : formatCurrency(policyData?.sumInsure) ?? '--'
                          }`}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.box}>
                    <View style={styles.simpleRow}>
                      <Image style={styles.boxIcons} source={icons.stats} />
                      <View style={styles.left}>
                        <InterRegular
                          style={styles.boxTextSmall}
                          name={
                            selectedPolicyObject?.company === 'Takaful'
                              ? 'PIA Value'
                              : 'Account Value'
                          }
                        />
                        <InterBold
                          style={styles.boxTextSmall}
                          name={`${
                            policyData?.accountValue == 0
                              ? 'N/A'
                              : formatCurrency(policyData?.accountValue) ?? '--'
                          }`}
                        />
                      </View>
                    </View>
                  </View>
                </View>
                <View style={[styles.row, styles.marginTop]}>
                  {policyData?.issueDate && (
                    <View>
                      <InterSemiBold
                        style={styles.whiteText}
                        name={'Issue Date'}
                      />
                      <InterSemiBold
                        style={styles.whiteText}
                        name={moment(
                          policyData?.issueDate,
                          'YYYY-MM-DD',
                        ).format('DD-MMM-YY')}
                      />
                    </View>
                  )}

                  {moment(policyData?.premiumDueDate).format('YYYY-MM-DD') !==
                    moment(policyData?.maturityDate).format('YYYY-MM-DD') && (
                    <View>
                      <InterSemiBold
                        style={styles.whiteText}
                        name={'Due Date'}
                      />
                      <InterSemiBold
                        style={styles.whiteText}
                        name={moment(
                          policyData?.premiumDueDate,
                          'YYYY-MM-DD',
                        ).format('DD-MMM-YY')}
                      />
                    </View>
                  )}

                  {policyData?.maturityDate && (
                    <View>
                      <InterSemiBold
                        style={styles.whiteText}
                        name={'Maturity Date'}
                      />
                      <InterSemiBold
                        style={styles.whiteText}
                        name={moment(
                          policyData?.maturityDate,
                          'YYYY-MM-DD',
                        ).format('DD-MMM-YY')}
                      />
                    </View>
                  )}
                </View>
                {vitalityMember && (
                  <TouchableOpacity
                    style={styles.centerAlign}
                    onPress={flipCard}>
                    <Image style={styles.rotateIcon} source={icons.rotate} />
                  </TouchableOpacity>
                )}
              </Animated.View>
            )}
            {showVitalityCard && (
              <Animated.View
                onLayout={onLayoutCard}
                style={[
                  styles.flipCard,
                  backAnimatedStyle,
                  {
                    position: 'absolute',
                    zIndex: isCardFlipped ? 1 : 0,
                  },
                ]}>
                <VitalityCard
                  onBadgePress={flipCard}
                  insurerCode={vitalityCardData?.insurerCode}
                  vitalityStatus={vitalityCardData?.vitalityStatus}
                  points={vitalityCardData?.points}
                  vitalityAge={vitalityCardData?.vitalityAge}
                  engagementStatus={vitalityCardData?.engagementStatus}
                  endDate={vitalityCardData?.endDate}
                  startDate={vitalityCardData?.startDate}
                />
              </Animated.View>
            )}
          </View>
        </View>
      </ImageBackground>

      <ScrollView
        contentContainerStyle={styles.padding}
        showsVerticalScrollIndicator={false}>
        <View style={styles.wrapedRow}>
          {!isCardFlipped &&
            dashboardData?.map((item, index) => renderItem({item, index}))}
        </View>
        {vitalityMember && isCardFlipped && (
          <>
            <View style={[styles.simpleRow, styles.centerJustified]}>
              <InterBold style={styles.vitalityText} name={'Vitality '} />
              <InterBold style={styles.vitalityBenefits} name={'Benefits!'} />
            </View>
            <View style={styles.wrapedRow}>
              {vitalityBenefits?.map((item, index) =>
                renderBenefits({item, index}),
              )}
            </View>
          </>
        )}
      </ScrollView>
      <FullScreenLoader loading={loading} />
    </View>
  );
};

export default HomeView;
