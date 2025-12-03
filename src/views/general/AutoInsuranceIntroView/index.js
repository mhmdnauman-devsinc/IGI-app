import React from 'react';
import {View, ScrollView, Image, TouchableOpacity} from 'react-native';
import {InterRegular, InterSemiBold, Button} from '../../../components';
import AutoInsuranceHeader from '../../../components/AutoInsuranceHeader';
import {icons} from '../../../assets';
import styles from './styles';

const AutoInsuranceIntroView = ({handleStartQuote, handleEnterReference}) => {
  const requirements = [
    {
      title: 'CNIC',
      description: 'Front and back photos of your ID card',
    },
    {
      title: 'Vehicle Photos',
      description: 'Front, back, and sides of your car',
    },
    {
      title: 'Registration',
      description: 'Vehicle registration document',
    },
  ];

  return (
    <View style={styles.container}>
      <AutoInsuranceHeader />

      <ScrollView style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={styles.carIconWrapper}>
            <Image source={icons.car} style={styles.carIcon} />
          </View>
        </View>

        <InterSemiBold name="Get Auto Insurance" style={styles.title} />
        <InterRegular
          name="Protect your vehicle with comprehensive coverage from IGI"
          style={styles.subtitle}
        />

        <View style={styles.requirementsContainer}>
          <InterSemiBold
            name="What you'll need:"
            style={styles.requirementsTitle}
          />

          {requirements.map((req, index) => (
            <View key={index} style={styles.requirementItem}>
              <View style={styles.checkIcon}>
                <Image source={icons.check} style={styles.checkImage} />
              </View>
              <View style={styles.requirementText}>
                <InterSemiBold name={req.title} style={styles.reqTitle} />
                <InterRegular
                  name={req.description}
                  style={styles.reqDescription}
                />
              </View>
            </View>
          ))}
        </View>

        <InterRegular
          name="The quote process takes approximately 5-10 minutes. You can save and resume later if needed."
          style={styles.timeInfo}
        />
      </ScrollView>

      <View style={styles.buttonContainer}>
        <Button name="Next" onPress={handleStartQuote} />

        <TouchableOpacity
          onPress={handleEnterReference}
          style={styles.referenceButton}>
          <InterRegular
            name="Already have a quote? "
            style={styles.referenceText}
          />
          <InterSemiBold
            name="Enter reference number"
            style={styles.referenceLink}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AutoInsuranceIntroView;
