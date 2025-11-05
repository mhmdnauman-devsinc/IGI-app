import React, {useMemo} from 'react';
import {Image, ScrollView, View} from 'react-native';
import {
  Button,
  InterMedium,
  InterRegular,
  InterSemiBold,
} from '../../../components';
import styles from '../styles';
import {icons} from '../../../assets';
import {COLORS, formatCurrency} from '../../../utils';

const SummaryOverview = ({
  selectedPlan,
  ownerDetails,
  onPressButton,
  onPressBack,
  createLoading,
}) => {
  const trasformObjectToArray = useMemo(
    () => [
      {
        label: 'Employment Type:',
        value: ownerDetails?.employmentStatus || 'N/A',
      },
      {
        label: 'Annual Income',
        value: ownerDetails?.netSalary
          ? formatCurrency(ownerDetails?.netSalary)
          : 'N/A',
      },
      {
        label: 'Age:',
        value: ownerDetails?.age || 'N/A',
      },
      {
        label: 'Phone Number',
        value: ownerDetails?.phoneNumber?.trim() || 'N/A',
      },

      {
        label: 'Email Address',
        value: ownerDetails?.emailAddress?.trim() || 'N/A',
      },
      {
        label: 'City',
        value: ownerDetails?.city?.trim() || 'N/A',
      },
      {
        label: 'Province',
        value: ownerDetails?.province?.trim() || 'N/A',
      },
      {
        label: 'Address',
        value: ownerDetails?.address?.trim() || 'N/A',
      },
    ],
    [ownerDetails],
  );

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.padding}
      style={styles.container}>
      <InterSemiBold
        style={[styles.compHeading, styles.topSpace]}
        name={'Summary Overview'}
      />
      <InterMedium
        style={styles.rangeLines}
        name="Purchase Plan summary overview."
      />
      <View style={styles.planContainer}>
        <View style={[styles.simpleRow, styles.border]}>
          <Image source={icons.pinkTick} style={styles.purchaseDevice} />
          <InterMedium style={[styles.text]} name="Selected Purchase Plan" />
        </View>
        <InterSemiBold
          style={styles.compHeading}
          name={selectedPlan?.PlanName ?? '--'}
        />
        <View style={styles.simpleRow}>
          <InterRegular style={styles.rangeLines} name="Monthly Premium: " />
          <InterMedium
            style={styles.rangeLines}
            name={
              selectedPlan?.Amount ? formatCurrency(selectedPlan?.Amount) : '--'
            }
          />
        </View>
        {selectedPlan?.PlanFeatures?.length > 0 &&
          selectedPlan?.PlanFeatures?.map((point, index) => (
            <View key={index} style={[styles.simpleRow, styles.topSpace]}>
              <Image source={icons.greenTick} style={styles.purchaseDevice} />
              <InterRegular
                style={styles.rangeLines}
                name={point?.FeatureName || '--'}
              />
            </View>
          ))}
      </View>
      <View style={styles.planContainer}>
        <InterSemiBold
          style={[styles.rangeText, styles.border, {textAlign: 'left'}]}
          name="Owner Details"
        />
        {trasformObjectToArray?.length > 0 &&
          trasformObjectToArray?.map((item, index) => (
            <View
              key={index}
              style={[styles.simpleRow, {justifyContent: 'space-between'}]}>
              <InterMedium style={styles.InfoLabel} name={item?.label} />
              <InterRegular style={styles.value} name={item?.value} />
            </View>
          ))}
      </View>
      <View style={styles.paddingButton}>
        <Button onPress={onPressButton} name={'Submit Request'} />
        <Button
          onPress={onPressBack}
          name={'Back'}
          loading={createLoading}
          containerStyle={styles.backBtn}
          textStyle={{color: COLORS.grayish}}
        />
      </View>
    </ScrollView>
  );
};

export default SummaryOverview;
