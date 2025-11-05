import React from 'react';
import {View, Image, TouchableOpacity, Modal} from 'react-native';
import Swiper from 'react-native-swiper';
import styles from '../styles';
import {icons} from '../../../assets';
import {Button, InterSemiBold} from '../../../components';

const Banner = ({
  banners,
  isModalOpen,
  handleLinkClick,
  closeModal,
  loading,
}) => {

 
  if (!isModalOpen || banners?.length === 0) return null;

  return (
    <Modal
      visible={isModalOpen}
      statusBarTranslucent
      transparent
      onRequestClose={closeModal}>

      <View style={styles.modalContent}>
        <View style={styles.modalView}>
          <Swiper key={banners?.length} paginationStyle={styles.swiperView} loop>
            {banners?.map((banner, index) => (
              <View key={index} style={styles.slide}>
                <Image
                  source={{uri: banner?.image}}
                  style={styles.image}
                  resizeMode="contain"
                />
                <View style={styles.buttonView}>
                  {banner?.buttonTitle && (
                    <Button
                      onPress={() =>
                        handleLinkClick(banner?.id, banner?.buttonLink)
                      }
                      containerStyle={styles.ctaButton}
                      textStyle={styles.buttonText}
                      numberOfLines={1}
                      name={banner?.buttonTitle}
                    />
                  )}
                  <TouchableOpacity
                    style={styles.closeView}
                    onPress={closeModal}>
                    <InterSemiBold style={styles.textStyle} name={'Dismiss'} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </Swiper>
        </View>
      </View>
    </Modal>
  );
};

export default Banner;
