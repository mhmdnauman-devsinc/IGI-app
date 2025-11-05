import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import WhiteWrapper from '../../components/WhiteWrapper';
import {
  DiscountsGrid,
  DownloadApp,
  InterMedium,
  InterRegular,
  InterSemiBold,
  Table,
} from '../../components';
import styles from './styles';
import {icons, images} from '../../assets';

const EmiratesView = ({
  data,
  header,
  secondHeader,
  businessData,
  businessHeader,
  discountsAvailed,
  onPressTerms,
}) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.paddingBottom}
      style={styles.container}>
      <Image style={styles.bannerImage} source={images.emiratesBanner} />
      <View style={styles.paddingView}>
        <InterSemiBold
          style={styles.headingText}
          name="Emirates Flight Discounts"
        />
        <InterRegular
          style={styles.subHeadingText}
          name="Exclusively for IGI Life Vitality Members"
        />
        <WhiteWrapper style={[styles.topSpace, {marginHorizontal: 0}]}>
          <View style={styles.simpleRow}>
            <Image source={icons.ticket} style={styles.infoIcon} />
            <InterSemiBold style={styles.headingText} name="First Booking" />
          </View>
          <InterMedium
            style={styles.infoText}
            name={'Up to 30% discount on Emirates flights per membership year.'}
          />
          <InterRegular
            style={styles.subHeadingText}
            name="Automatically applied based on Vitality Status at time of booking."
          />
        </WhiteWrapper>

        <WhiteWrapper style={[styles.topSpace, {marginHorizontal: 0}]}>
          <View style={styles.simpleRow}>
            <Image source={icons.airplaneMode} style={styles.infoIcon} />
            <InterSemiBold
              style={styles.headingText}
              name="Subsequent Bookings"
            />
          </View>
          <InterMedium
            style={styles.infoText}
            name={'Up to 20% discount on additional flights.'}
          />
          <InterRegular
            style={styles.subHeadingText}
            name="Discount % depends on Vitality Status."
          />
        </WhiteWrapper>

        <InterSemiBold
          style={[styles.headingText, styles.verticalPadding]}
          name="Vitality Benefits - Economy"
        />
        <Table tbody={data} thead={header} secondHeader={secondHeader} />

        <InterSemiBold
          style={[styles.headingText, styles.verticalPadding, styles.topSpace]}
          name="Vitality Benefits - Business"
        />
        <Table
          tbody={businessData}
          thead={businessHeader}
          secondHeader={secondHeader}
        />

        <DiscountsGrid discountsAvailed={discountsAvailed} />
        <TouchableOpacity onPress={() => onPressTerms()}>
          <InterSemiBold
            style={[styles.terms, styles.topSpace]}
            name="Vitality Travel Benefit Guide T&C Emirates REV"
          />
        </TouchableOpacity>
      </View>
      <DownloadApp />
    </ScrollView>
  );
};

export default EmiratesView;
