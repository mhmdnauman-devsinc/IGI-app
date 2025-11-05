import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {images} from '../../assets';
import {
  DiscountsGrid,
  DownloadApp,
  InterBold,
  InterMedium,
  InterRegular,
  InterSemiBold,
} from '../../components';
import {SingleIconCard} from './components';

const ZiaraView = ({
  eligibilityRequirements,
  vitalityDiscounts,
  bookingTerms,
  discountsAvailed,
  onPressTerms,
  onPressCreatePackage,
}) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.paddingBottom}
      style={styles.container}>
      <Image style={styles.bannerImage} source={images.ziara} />
      <View style={styles.paddingView}>
        <InterSemiBold
          style={styles.headingText}
          name="Ziara Vitality Benefits"
        />
        <InterRegular
          style={styles.subHeadingText}
          name="IGI Life Vitality members enjoy up to 10% discounts on Ziara travel packages."
        />
        <InterSemiBold
          style={[styles.headingText, styles.topSpace]}
          name="Eligibility Requirements"
        />
        {eligibilityRequirements?.map((item, index) => (
          <SingleIconCard key={index} icon={item?.icon} text={item?.text} />
        ))}

        <InterSemiBold
          style={[styles.headingText, styles.topSpace]}
          name="Your IGI Vitality Status Discount"
        />
        <View style={styles.statusGrid}>
          {vitalityDiscounts?.map(({icon, title, value}, index) => (
            <View
              key={index}
              style={[
                styles.whiteBg,
                styles.statusCard,
                index >= 3 && {width: '100%'},
              ]}>
              <Image source={icon} style={styles.statusIcon} />
              <InterSemiBold style={styles.statusTitle} name={title} />
              <InterBold style={styles.statusValue} name={value} />
            </View>
          ))}
        </View>

        <InterSemiBold
          style={[styles.headingText, styles.topSpace]}
          name="Booking Terms"
        />
        {bookingTerms?.map((item, index) => (
          <SingleIconCard key={index} icon={item?.icon} text={item?.text} />
        ))}

        <DiscountsGrid discountsAvailed={discountsAvailed} />
        <TouchableOpacity onPress={() => onPressTerms()}>
          <InterSemiBold
            style={styles.terms}
            name="Read full airline and booking T&C"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onPressCreatePackage()}>
          <InterSemiBold style={styles.terms} name="Create Your Package" />
        </TouchableOpacity>
      </View>
      <DownloadApp />
    </ScrollView>
  );
};

export default ZiaraView;
