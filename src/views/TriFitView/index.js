import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {icons, images} from '../../assets';
import {
  Button,
  DownloadApp,
  InterMedium,
  InterRegular,
  InterSemiBold,
} from '../../components';
import WhiteWrapper from '../../components/WhiteWrapper';
import {SingleInfoCard} from './components';

const TriFitView = ({features, onPressTerms}) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.paddingBottom}
      style={styles.container}>
      <Image style={styles.bannerImage} source={images.TriFitBanner} />
      <WhiteWrapper style={styles.topSpace}>
        <InterSemiBold
          style={styles.headingText}
          name="Tri Fit - Vitality Membership"
        />
        <InterMedium
          style={styles.subHeadingText}
          name={'Exclusively for IGI Life Vitality Members'}
        />
        <InterRegular
          style={[styles.subHeadingText, styles.border]}
          name={
            'Tri Fit Fitness Club and IGI Life Vitality bring you an exclusive 20% discount on your monthly membership fee. Get fit, stay healthy, and save more'
          }
        />
        {features?.map((item, index) => (
          <View key={index} style={styles.bulletItem}>
            <Image source={icons.star} style={styles.bulletIcon} />
            <InterRegular style={styles.bulletText} name={item} />
          </View>
        ))}
        <Button
          onPress={() => onPressTerms()}
          name={'Discover More'}
          containerStyle={styles.button}
          textStyle={styles.buttonText}
        />
        <InterRegular
          style={[styles.subHeadingText]}
          name={
            'Offer valid for active Vitality members residing in Karachi only. Cannot be combined with other promotions.'
          }
        />
      </WhiteWrapper>

      <View style={styles.benefit}>
        <InterSemiBold
          style={[styles.headingText, styles.topSpace]}
          name="IGI Life Vitality Benefit"
        />
        <SingleInfoCard
          icon={icons.oneTime}
          title="One-time Registration Fee"
          value="NIL"
        />
        <SingleInfoCard
          icon={icons.membership}
          title="Membership Fee Discount Year 1"
          value="20%"
        />
        <SingleInfoCard
          icon={icons.clock}
          title="Year 2 & Onwards"
          valueNote="Up to 20% subject to meeting the yearly eligibility criteria"
        />

        <InterSemiBold
          style={[styles.headingText, styles.topSpace]}
          name="Eligibility Criteria"
        />
        <SingleInfoCard
          icon={icons.run}
          title="Minimum Number of Gym Visits in a Year - 36"
        />
        <SingleInfoCard
          icon={icons.gym}
          title="Minimum Time Per Gym Visit 30 minutes"
        />
      </View>

      <DownloadApp />
    </ScrollView>
  );
};

export default TriFitView;
