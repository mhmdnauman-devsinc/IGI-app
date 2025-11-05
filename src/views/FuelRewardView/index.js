import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import WhiteWrapper from '../../components/WhiteWrapper';
import {icons, images} from '../../assets';
import styles from './styles';
import {DownloadApp, InterMedium, InterSemiBold} from '../../components';
import {SingleStepView} from './components';

const FuelRewardView = ({earnPoints, onPressTerms}) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.paddingBottom}
      style={styles.container}>
      <Image style={styles.bannerImage} source={images.fuelBanner} />
      <View style={styles.padding}>
        <InterSemiBold
          style={[styles.mainHeadingText, styles.topSpace]}
          name="Partner Fuel Stations"
        />
        <View style={styles.partnerRow}>
          <View style={styles.partnerCard}>
            <Image source={icons.parco} style={styles.partnerLogo} />
          </View>
        </View>
      </View>
      <WhiteWrapper style={[styles.topSpace, styles.paddingBottom]}>
        <View style={[styles.center, styles.topSpace]}>
          <Image source={icons.infini} style={styles.iconLogo} />
          {earnPoints?.map((section, index) => (
            <SingleStepView
              key={index}
              isLast={index === earnPoints?.length - 1}
              title={{
                line1: section?.title?.line1,
                line2: section?.title?.line2,
              }}
              subTitle={section?.title?.sub}
              steps={section?.steps}
            />
          ))}
        </View>
      </WhiteWrapper>

      <TouchableOpacity onPress={() => onPressTerms()}>
        <InterMedium style={styles.terms} name={'Terms & Conditions'} />
      </TouchableOpacity>

      <DownloadApp
        appStoreLink={
          'https://apps.apple.com/pk/app/infini-by-parco-gunvor/id1497775737'
        }
        playStoreLink="https://play.google.com/store/apps/details?id=com.altpay.infini.consumerapp"
        label=" INFINI "
      />
    </ScrollView>
  );
};

export default FuelRewardView;
