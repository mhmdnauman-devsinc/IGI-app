import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {icons, images} from '../../assets';
import {
  InterBold,
  InterMedium,
  InterRegular,
  InterSemiBold,
} from '../../components';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS, vh} from '../../utils';
import DownloadApp from '../../components/DownloadApp';
import Loader from '../../components/Loader';

const VitalityVouchersView = ({
  data,
  toggleAccordion,
  onPressTerms,
  loading,
}) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.paddingBottom}
      style={styles.container}>
      <Image style={styles.bannerImage} source={images.vitalityVouchers} />
      {loading && <Loader />}
      <View style={styles.paddingContainer}>
        <InterSemiBold
          style={styles.availableRewards}
          name="Available Rewards"
        />
        <View style={styles.whiteBackground}>
          {!loading &&
            data?.map((item, index) => (
              <View key={index}>
                <TouchableOpacity onPress={() => toggleAccordion(index)}>
                  <LinearGradient
                    style={[index !== 0 && {marginTop: vh}]}
                    start={{x: 1, y: 0}}
                    end={{x: 0, y: 0}}
                    colors={[COLORS.lightBlue, COLORS.btn2Color]}>
                    <View style={styles.singleReward}>
                      <Image style={styles.rewardIcon} source={item?.icon} />
                      <InterBold
                        style={styles.rewardDiscount}
                        name={item?.discount}
                      />
                      <InterRegular style={styles.text} name={item?.text} />
                      <Image
                        source={item.isOpen ? icons.upIcon : icons.downIcon}
                        style={[styles.arrowIcon, {marginLeft: '22%'}]}
                      />
                      {item?.comingSoon && (
                        <View style={styles.comingBox}>
                          <InterBold
                            style={styles.coming}
                            name="COMING SOON!"
                          />
                        </View>
                      )}
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
                {item?.isOpen && (
                  <View style={styles.rewardDetailBox}>
                    <View
                      style={[
                        styles.simpleRow,
                        {justifyContent: 'space-between'},
                      ]}>
                      <InterSemiBold
                        name="Total Availed Amount:"
                        style={[styles.text, {color: COLORS.black}]}
                      />
                      <InterSemiBold
                        name={item?.totalAmount}
                        style={[styles.text, {color: COLORS.black}]}
                      />
                    </View>
                    <View
                      style={[
                        styles.simpleRow,
                        {justifyContent: 'space-between', paddingTop: vh * 0.5},
                      ]}>
                      <InterSemiBold
                        name="Total Availed Vouchers:"
                        style={[styles.text, {color: COLORS.black}]}
                      />
                      <InterSemiBold
                        name={item?.totalVouchers}
                        style={[styles.text, {color: COLORS.black}]}
                      />
                    </View>
                  </View>
                )}
              </View>
            ))}
          <View
            style={[
              styles.simpleRow,
              styles.topSpace,
              {justifyContent: 'center', alignItems: 'center'},
            ]}>
            <TouchableOpacity onPress={() => onPressTerms('VoucherInfo')}>
              <InterSemiBold style={styles.link} name={'Vouchers Detail'} />
            </TouchableOpacity>
            <Image style={styles.arrowIcon} source={icons.grayRightArrow} />
          </View>
        </View>
      </View>
      <TouchableOpacity onPress={() => onPressTerms('WeeklyRewards')}>
        <InterMedium style={styles.terms} name={'Terms & Conditions'} />
      </TouchableOpacity>
      <DownloadApp />
    </ScrollView>
  );
};
export default VitalityVouchersView;
