import React, {Fragment} from 'react';
import {
  Button,
  InterMedium,
  InterRegular,
  InterSemiBold,
  ValuePicker,
} from '../../../components';
import {View, Image} from 'react-native';
import styles from '../styles';
import {icons} from '../../../assets';
import {formatCurrency} from '../../../utils';

const PlanSelection = ({
  seletedPolicy,
  policyType,
  selectedPlan,
  plans,
  onSelectValue,
  onPressButton,
}) => {
  return (
    <Fragment>
      <ValuePicker
        value={seletedPolicy?.name}
        containerStyle={styles.valuePicker}
        onPressValue={policy => onSelectValue('policyType', policy)}
        array={policyType}
        placeholder={'Select Plan Type'}
        label={'Plan Type'}
      />
      <ValuePicker
        value={selectedPlan?.name}
        containerStyle={styles.valuePicker}
        onPressValue={plan => onSelectValue('plan', plan)}
        array={plans}
        placeholder={'Select Plan'}
        label={'Plan'}
      />
      {selectedPlan && (
        <View style={styles.planContainer}>
          <View style={[styles.simpleRow, styles.spaeBetween]}>
            <InterSemiBold
              style={styles.rangeText}
              name={selectedPlan?.PlanName ?? '--'}
            />
            <InterMedium
              style={styles.text}
              name={
                selectedPlan?.Amount
                  ? formatCurrency(selectedPlan?.Amount)
                  : 'PKR 0.00'
              }
            />
          </View>
          <InterRegular
            style={[styles.rangeLines, styles.padding]}
            name={selectedPlan?.Description ?? '--'}
          />
          {selectedPlan?.PlanFeatures?.length > 0 &&
            selectedPlan?.PlanFeatures?.map((point, index) => (
              <View key={index} style={styles.simpleRow}>
                <Image source={icons.greenTick} style={styles.purchaseDevice} />
                <InterRegular
                  style={styles.rangeLines}
                  name={point?.FeatureName}
                />
              </View>
            ))}
        </View>
      )}
      <Button
        onPress={onPressButton}
        disabled={!selectedPlan}
        name={'Select plan'}
        showLeftIcon
        leftIcon={icons.circleTick}
      />
    </Fragment>
  );
};
export default PlanSelection;
