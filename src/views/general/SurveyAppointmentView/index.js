import React from 'react';
import {View, ScrollView, Image} from 'react-native';
import {
  InterRegular,
  InterSemiBold,
  Button,
  InputField,
  DatePicker,
} from '../../../components';
import AutoInsuranceHeader from '../../../components/AutoInsuranceHeader';
import {formatCurrency} from '../../../utils';
import {icons} from '../../../assets';
import styles from './styles';

const SurveyAppointmentView = ({
  appointmentDate,
  surveyLocation,
  isFormValid,
  isSubmitting,
  handleDateChange,
  handleLocationChange,
  handleSubmit,
}) => {
  console.log('SurveyAppointment Debug:', {
    appointmentDate,
    surveyLocation,
    isFormValid,
    isSubmitting,
  });

  return (
    <View style={styles.container}>
      <AutoInsuranceHeader showInfo />

      <ScrollView style={styles.content}>
        <View style={styles.appointmentSection}>
          <InterSemiBold
            name="Survey Appointment"
            style={styles.sectionTitle}
          />

          <InterRegular name="Select Date" style={styles.inputLabel} />
          <DatePicker
            placeholder="dd/mm/yyyy"
            value={appointmentDate}
            onSelectValue={handleDateChange}
            containerStyle={styles.datePicker}
          />

          <InterRegular name="Survey Location" style={styles.inputLabel} />
          <InputField
            placeholder="Enter complete address"
            value={surveyLocation}
            onChangeText={handleLocationChange}
            multiline
            numberOfLines={4}
            containerStyle={styles.locationInput}
          />

          <View style={styles.noteContainer}>
            <InterRegular
              name="IGI may conduct in-person survey. Please confirm location."
              style={styles.noteText}
            />
          </View>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.shield} style={styles.iconImage} />
            </View>
            <View style={styles.infoText}>
              <InterSemiBold name="Legal Cover Note" style={styles.infoTitle} />
              <InterRegular
                name="Upon submission, your Legal Cover Note will be issued (valid 7 days)."
                style={styles.infoDescription}
              />
            </View>
          </View>

          <View style={styles.infoItem}>
            <View style={[styles.infoIcon, styles.warningIcon]}>
              <Image source={icons.warning} style={styles.iconImage} />
            </View>
            <View style={styles.infoText}>
              <InterSemiBold name="Payment Required" style={styles.infoTitle} />
              <InterRegular
                name="Complete payment within 24 hours or vehicle photos & survey will be re-required."
                style={styles.infoDescription}
              />
            </View>
          </View>
        </View>

        <View style={styles.summarySection}>
          <InterSemiBold name="Summary" style={styles.summaryTitle} />

          <View style={styles.summaryRow}>
            <InterRegular name="Plan Selected" style={styles.summaryLabel} />
            <InterSemiBold
              name="Full Comprehensive"
              style={styles.summaryValue}
            />
          </View>

          <View style={styles.summaryRow}>
            <InterRegular name="Premium Amount" style={styles.summaryLabel} />
            <InterSemiBold
              name={formatCurrency(45000)}
              style={styles.summaryValue}
            />
          </View>

          <View style={styles.summaryRow}>
            <InterRegular name="Add-ons" style={styles.summaryLabel} />
            <InterSemiBold name="None" style={styles.summaryValue} />
          </View>

          <View style={styles.summaryRow}>
            <InterRegular name="Discount Applied" style={styles.summaryLabel} />
            <InterSemiBold
              name="- PKR 0"
              style={[styles.summaryValue, styles.discountValue]}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <InterSemiBold name="Total Premium" style={styles.totalLabel} />
            <InterSemiBold
              name={formatCurrency(45000)}
              style={styles.totalValue}
            />
          </View>
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <Button
          name={isSubmitting ? 'Submitting...' : '✓ Submit & Issue Cover Note'}
          onPress={handleSubmit}
          disabled={!isFormValid}
          containerStyle={styles.submitButton}
        />
      </View>
    </View>
  );
};

export default SurveyAppointmentView;
