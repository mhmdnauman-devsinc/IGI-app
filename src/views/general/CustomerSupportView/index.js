import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Text,
  ImageBackground,
} from 'react-native';
import {icons, images} from '../../../assets';
import {InterBold, InterRegular, InterSemiBold} from '../../../components';
import styles from './styles';

const CustomerSupportView = ({
  handleCallNow,
  handleSendEmail,
  handleLiveChat,
  handleFAQs,
  handleVisitBranch,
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
        <InterSemiBold style={styles.headerTitle} name="Customer Support" />
      </ImageBackground>

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <View style={styles.heroIcon}>
            <Image source={icons.phone} style={styles.phoneIcon} />
          </View>
          <InterBold style={styles.heroTitle} name="We're Here to Help!" />
          <InterRegular
            style={styles.heroSubtitle}
            name="Our customer care team is ready to assist you with any questions or concerns."
          />
        </View>

        <TouchableOpacity style={styles.supportCard} onPress={handleCallNow}>
          <View style={styles.supportIconContainer}>
            <Image source={icons.phone} style={styles.supportIcon} />
          </View>
          <View style={styles.supportContent}>
            <InterSemiBold
              style={styles.supportTitle}
              name="Call IGI Customer Care"
            />
            <InterRegular
              style={styles.supportDescription}
              name="Speak with our support representative directly for immediate assistance."
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleCallNow}>
          <ImageBackground
            source={images.header}
            style={styles.primaryButton}
            imageStyle={styles.primaryButtonImage}>
            <Image source={icons.phone} style={styles.buttonIcon} />
            <InterSemiBold style={styles.primaryButtonText} name="Call Now" />
          </ImageBackground>
        </TouchableOpacity>

        <TouchableOpacity style={styles.supportCard} onPress={handleSendEmail}>
          <View style={styles.supportIconContainer}>
            <Image source={icons.email} style={styles.supportIcon} />
          </View>
          <View style={styles.supportContent}>
            <InterSemiBold style={styles.supportTitle} name="Email Support" />
            <InterRegular
              style={styles.supportDescription}
              name="Write to us at support@igilife.com.pk"
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={handleSendEmail}>
          <InterSemiBold style={styles.secondaryButtonText} name="Send Email" />
        </TouchableOpacity>

        <InterSemiBold
          style={styles.sectionTitle}
          name="Other Ways to Get Help"
        />

        <View style={styles.helpOptionsContainer}>
          <TouchableOpacity style={styles.helpOption} onPress={handleLiveChat}>
            <View style={styles.helpOptionIcon}>
              <Image source={icons.contact} style={styles.helpOptionImage} />
            </View>
            <InterSemiBold style={styles.helpOptionTitle} name="Live Chat" />
            <InterRegular
              style={styles.helpOptionSubtitle}
              name="Coming soon"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.helpOption} onPress={handleFAQs}>
            <View style={styles.helpOptionIcon}>
              <Image source={icons.faq} style={styles.helpOptionImage} />
            </View>
            <InterSemiBold style={styles.helpOptionTitle} name="FAQs" />
            <InterRegular
              style={styles.helpOptionSubtitle}
              name="Find answers"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.helpOption}
            onPress={handleVisitBranch}>
            <View style={styles.helpOptionIcon}>
              <Image source={icons.mapPin} style={styles.helpOptionImage} />
            </View>
            <InterSemiBold style={styles.helpOptionTitle} name="Visit Branch" />
            <InterRegular style={styles.helpOptionSubtitle} name="Locate us" />
          </TouchableOpacity>
        </View>

        <View style={styles.availabilityCard}>
          <Image source={icons.clock} style={styles.clockIcon} />
          <InterRegular
            style={styles.availabilityText}
            name="Available Monday–Friday, 9 AM–5 PM. For emergencies, you can reach us 24/7."
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default CustomerSupportView;
