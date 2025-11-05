import React from 'react';
import {ImageBackground, ScrollView, View} from 'react-native';
import styles from './styles';
import {images} from '../../assets';
import {
  Button,
  InterBold,
  InterRegular,
  InterSemiBold,
  SuccessModal,
} from '../../components';
import {vh} from '../../utils';

const VitalityMemberShipView = ({
  handleModalVisibility,
  showModal,
  data,
  onPressApplyMemberShip,
  message,
  loading,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={false}
        style={styles.flex}>
        <InterBold
          style={styles.vitalityText}
          name={'Vitality Benefits & Features'}
        />
        <InterRegular
          style={styles.subHeading}
          name={'Elevate your well-being with the\n IGI Life Vitality!'}
        />
        {data?.map((item, index) => (
          <ImageBackground
            imageStyle={styles.borderRaius}
            style={styles.backgroundImage}
            key={index}
            source={item?.image}>
            <InterSemiBold style={styles.heading} name={item?.heading} />
          </ImageBackground>
        ))}
        <InterRegular
          style={[styles.subHeading, {fontSize: vh * 1.7, marginTop: vh}]}
          name={
            'From movie vouchers to cashback on\n wearables, your wellness journey just\n got more rewarding.'
          }
        />
      </ScrollView>
      <Button
        loading={loading}
        onPress={onPressApplyMemberShip}
        name={'Apply For Membership'}
      />

      <SuccessModal
        message={message}
        onRequestClose={() => handleModalVisibility(false)}
        visible={showModal}
      />
    </View>
  );
};
export default VitalityMemberShipView;
