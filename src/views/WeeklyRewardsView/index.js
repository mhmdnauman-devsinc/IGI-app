import React from 'react';
import {Image, ScrollView, View} from 'react-native';
import {DownloadApp, InterRegular, InterSemiBold} from '../../components';
import styles from './styles';
import {icons} from '../../assets';

const WeeklyRewardsView = ({rewards}) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.paddingBottom}
      style={styles.container}>
      <View style={styles.paddingView}>
        {rewards.map((reward, idx) => (
          <View key={idx} style={styles.topSpace}>
            <View style={styles.row}>
              <InterSemiBold style={styles.headingText} name={reward?.title} />
              <Image style={styles.statusIcon} source={reward?.icon} />
            </View>
            {reward?.content?.map((text, index) => (
              <View key={index} style={styles.marginVertical}>
                <InterRegular
                  style={styles.infoText}
                  name={`${index + 1}. ${text}`}
                />
              </View>
            ))}
          </View>
        ))}

        <View style={styles.infoContainer}>
          <View
            style={[
              {flexDirection: 'row', alignItems: 'center'},
              styles.marginVertical,
            ]}>
            <Image style={styles.infoIcon} source={icons.info} />
            <InterSemiBold style={styles.headingText} name="Note" />
          </View>
          <InterRegular
            style={styles.infoText}
            name={
              'Company may add or remove reward partners from the ones mentioned above. The Company reserves the right to change the amount of Active Rewards from time to time.\nFor more information: Please refer to the Benefit Guide'
            }
          />
        </View>
      </View>
      <DownloadApp />
    </ScrollView>
  );
};

export default WeeklyRewardsView;
