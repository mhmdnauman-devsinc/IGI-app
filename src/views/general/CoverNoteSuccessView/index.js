import React from 'react';
import {View, ScrollView, Image} from 'react-native';
import {InterRegular, InterSemiBold, Button} from '../../../components';
import AutoInsuranceHeader from '../../../components/AutoInsuranceHeader';
import {formatCurrency} from '../../../utils';
import {icons} from '../../../assets';
import styles from './styles';

const CoverNoteSuccessView = ({handleBackToHome}) => {
  return (
    <View style={styles.container}>
      <AutoInsuranceHeader showInfo />
      
      <ScrollView style={styles.content}>
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <Image source={icons.checkCircle} style={styles.checkIcon} />
          </View>
          
          <InterSemiBold name="Cover Note Issued!" style={styles.successTitle} />
          <InterRegular 
            name="Your Legal Cover Note has been issued and is valid for 7 days." 
            style={styles.successSubtitle} 
          />
        </View>
        
        <View style={styles.detailsSection}>
          <View style={styles.detailRow}>
            <InterRegular name="Cover Note Number" style={styles.detailLabel} />
            <InterSemiBold name="CN-2024-12345" style={styles.detailValue} />
          </View>
          
          <View style={styles.detailRow}>
            <InterRegular name="Valid Until" style={styles.detailLabel} />
            <InterSemiBold name="Jan 15, 2025" style={styles.detailValue} />
          </View>
          
          <View style={styles.detailRow}>
            <InterRegular name="Premium Due" style={styles.detailLabel} />
            <InterSemiBold name={formatCurrency(45000)} style={styles.detailValue} />
          </View>
        </View>
        
        <View style={styles.warningSection}>
          <View style={styles.warningIcon}>
            <Image source={icons.warning} style={styles.warningImage} />
          </View>
          <InterRegular 
            name="Complete payment within 24 hours or vehicle photos & survey will be re-required." 
            style={styles.warningText} 
          />
        </View>
      </ScrollView>
      
      <View style={styles.buttonContainer}>
        <Button
          name="Back to Home"
          onPress={handleBackToHome}
        />
      </View>
    </View>
  );
};

export default CoverNoteSuccessView;