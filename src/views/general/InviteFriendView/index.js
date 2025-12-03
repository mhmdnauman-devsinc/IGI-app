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

const InviteFriendView = ({
  handleCopyLink,
  handleShareViaApps,
  appLink,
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
        <InterSemiBold style={styles.headerTitle} name="Invite a Friend" />
      </ImageBackground>

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <View style={styles.heroIcon}>
            <Image source={icons.user} style={styles.friendIcon} />
          </View>
          <InterBold style={styles.heroTitle} name="Share the IGI App with Your Friends!" />
          <InterRegular
            style={styles.heroSubtitle}
            name="Invite friends to explore our insurance and investment solutions."
          />
        </View>

        <View style={styles.shareCard}>
          <InterSemiBold style={styles.linkLabel} name="App Link:" />
          
          <View style={styles.linkContainer}>
            <InterRegular style={styles.linkText} name={appLink} />
          </View>

          <TouchableOpacity style={styles.copyButton} onPress={handleCopyLink}>
            <Image source={icons.copyLink} style={styles.copyIcon} />
            <InterSemiBold style={styles.copyButtonText} name="Copy Link" />
          </TouchableOpacity>

          <InterRegular style={styles.orText} name="or" />

          <TouchableOpacity onPress={handleShareViaApps}>
            <ImageBackground
              source={images.header}
              style={styles.shareButton}
              imageStyle={styles.shareButtonImage}>
              <Image source={icons.arrowUp} style={styles.shareIcon} />
              <InterSemiBold style={styles.shareButtonText} name="Share via Apps" />
            </ImageBackground>
          </TouchableOpacity>
        </View>

        <InterSemiBold style={styles.howItWorksTitle} name="How It Works" />

        <View style={styles.stepsContainer}>
          <View style={styles.stepItem}>
            <View style={styles.stepIcon}>
              <Image source={icons.copyLink} style={styles.stepImage} />
            </View>
            <InterSemiBold style={styles.stepTitle} name="Copy Link" />
            <InterRegular style={styles.stepDescription} name="" />
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepIcon}>
              <Image source={icons.user} style={styles.stepImage} />
            </View>
            <InterSemiBold style={styles.stepTitle} name="Share with Friends" />
            <InterRegular style={styles.stepDescription} name="" />
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepIcon}>
              <Image source={icons.tick} style={styles.stepImage} />
            </View>
            <InterSemiBold style={styles.stepTitle} name="They Join IGI App" />
            <InterRegular style={styles.stepDescription} name="" />
          </View>
        </View>

        <InterRegular
          style={styles.footerText}
          name="Your friends can sign up directly using your shared link. Thank you for spreading the word!"
        />
      </ScrollView>
    </View>
  );
};

export default InviteFriendView;