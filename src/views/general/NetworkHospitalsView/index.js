import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
} from 'react-native';
import {icons, images} from '../../../assets';
import {InterBold, InterRegular, InterSemiBold} from '../../../components';
import styles from './styles';

const NetworkHospitalsView = ({
  handleViewOnlineHospitals,
  handleViewOnlineWorkshops,
  handleDownloadPDF,
  handleOpenDownload,
  recentDownloads,
  navigation,
}) => {
  return (
    <View style={styles.container}>
      <ImageBackground source={images.header} style={styles.header}>
        {navigation.canGoBack() && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Image source={icons.generalBack} style={styles.backIcon} />
          </TouchableOpacity>
        )}
        <InterSemiBold style={styles.headerTitle} name="Network Hospitals & Panel" />
      </ImageBackground>

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <View style={styles.heroIcon}>
            <Image source={icons.documents} style={styles.hospitalIcon} />
          </View>
          <InterBold style={styles.heroTitle} name="Find Our Partner Hospitals & Workshops" />
          <InterRegular
            style={styles.heroSubtitle}
            name="Access and download verified IGI partner networks for your convenience."
          />
        </View>

        <View style={styles.serviceCard}>
          <View style={styles.serviceHeader}>
            <View style={styles.serviceIconContainer}>
              <Image source={icons.documents} style={styles.serviceIcon} />
            </View>
            <View style={styles.serviceContent}>
              <InterSemiBold style={styles.serviceTitle} name="Network Hospitals" />
              <InterRegular
                style={styles.serviceDescription}
                name="View and download the list of our partner hospitals nationwide."
              />
            </View>
          </View>

          <TouchableOpacity onPress={handleViewOnlineHospitals}>
            <ImageBackground
              source={images.header}
              style={styles.primaryButton}
              imageStyle={styles.primaryButtonImage}>
              <InterSemiBold style={styles.primaryButtonText} name="View Online" />
            </ImageBackground>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.downloadButton}
            onPress={() => handleDownloadPDF('hospitals')}>
            <Image source={icons.download} style={styles.downloadIcon} />
            <InterSemiBold style={styles.downloadText} name="Download PDF" />
          </TouchableOpacity>
        </View>

        <View style={styles.serviceCard}>
          <View style={styles.serviceHeader}>
            <View style={styles.serviceIconContainer}>
              <Image source={icons.car} style={styles.serviceIcon} />
            </View>
            <View style={styles.serviceContent}>
              <InterSemiBold style={styles.serviceTitle} name="Panel Workshops" />
              <InterRegular
                style={styles.serviceDescription}
                name="Find approved workshops in your insurance panel network."
              />
            </View>
          </View>

          <TouchableOpacity onPress={handleViewOnlineWorkshops}>
            <ImageBackground
              source={images.header}
              style={styles.primaryButton}
              imageStyle={styles.primaryButtonImage}>
              <InterSemiBold style={styles.primaryButtonText} name="View Online" />
            </ImageBackground>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.downloadButton}
            onPress={() => handleDownloadPDF('workshops')}>
            <Image source={icons.download} style={styles.downloadIcon} />
            <InterSemiBold style={styles.downloadText} name="Download PDF" />
          </TouchableOpacity>
        </View>

        <InterSemiBold style={styles.sectionTitle} name="Recent Downloads" />

        {recentDownloads.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.downloadItem}
            onPress={() => handleOpenDownload(item)}>
            <View style={styles.fileIconContainer}>
              <Image source={icons.file} style={styles.fileIcon} />
            </View>
            <View style={styles.downloadContent}>
              <InterSemiBold style={styles.downloadName} name={item.name} />
              <InterRegular style={styles.downloadDate} name={item.date} />
            </View>
            <Image source={icons.arrowRight} style={styles.openIcon} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default NetworkHospitalsView;