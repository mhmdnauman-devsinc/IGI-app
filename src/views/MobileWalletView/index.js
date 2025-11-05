import React from 'react';
import {Image, ScrollView, View} from 'react-native';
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
import {PieChart} from 'react-native-gifted-charts';
import {vw} from '../../utils';
import {ShadedBadge} from './components';

const MobileWalletView = ({pieData, rewardSteps}) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.paddingBottom}
      style={styles.container}>
      <Image style={styles.bannerImage} source={images.mobileWalletBanner} />
      <WhiteWrapper style={styles.topSpace}>
        <View style={styles.chartContainer}>
          <PieChart
            data={pieData}
            donut
            radius={vw * 12}
            innerRadius={vw * 9}
            centerLabelComponent={() => (
              <InterSemiBold name="80%" style={styles.chartText} />
            )}
          />
        </View>
        <InterMedium
          style={styles.subHeadingText}
          name={'Complete your weekly \n goal to unlock this reward!'}
        />
      </WhiteWrapper>
      <View style={styles.benefit}>
        <InterSemiBold
          style={[styles.headingText, styles.topSpace]}
          name="PKR 500 Easy Tickets Mobile Top-up"
        />
        <InterRegular
          style={{textAlign: 'left'}}
          name={'Valid for any GSM mobile number in Pakistan.'}
        />
      </View>
      <View style={[styles.stepContainer, {justifyContent: 'space-between'}]}>
        <Image style={styles.simIcon} source={icons.ufone} />
        <Image style={styles.simIcon} source={icons.zong} />
        <Image style={styles.simIcon} source={icons.telenor} />
        <Image style={styles.simIcon} source={icons.mobilink} />
      </View>
      {rewardSteps?.map((step, index) => (
        <View key={index} style={styles.stepContainer}>
          <View style={[styles.iconCircle, {backgroundColor: step.bgColor}]}>
            <Image source={icons.reward} style={styles.rewardIcon} />
          </View>
          <InterRegular name={step.text} style={styles.stepText} />
        </View>
      ))}

      <WhiteWrapper>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <InterSemiBold style={[styles.headingText]} name="How To Redeem" />
          <ShadedBadge label="Connected" type="connected" />
        </View>
        <InterRegular
          style={[styles.stepText, styles.topSpace]}
          name={'1. Open Easy Tickets Mobile App or visit www.easytickets.pk'}
        />
        <InterRegular
          style={[styles.stepText, styles.topSpace]}
          name={'2. Enter your voucher code to apply credit.'}
        />
        <Button name={'Open EasyTickets'} containerStyle={styles.button} />
      </WhiteWrapper>

      <WhiteWrapper style={styles.topSpace}>
        <InterSemiBold
          name="Recent Rewards"
          style={[styles.headingText, styles.border]}
        />
        <View style={[styles.rewardRow, styles.border]}>
          <View>
            <InterSemiBold name="April 15, 2025" style={styles.stepText} />
            <InterSemiBold name="VOU****1234" style={styles.stepText} />
          </View>
          <ShadedBadge label="Redeemed" type="redeemed" />
        </View>
        <View style={styles.rewardRow}>
          <View>
            <InterSemiBold name="April 15, 2025" style={styles.stepText} />
            <InterSemiBold name="VOU****1234" style={styles.stepText} />
          </View>
          <ShadedBadge label="Active" type="active" />
        </View>
      </WhiteWrapper>
      <DownloadApp />
    </ScrollView>
  );
};

export default MobileWalletView;
