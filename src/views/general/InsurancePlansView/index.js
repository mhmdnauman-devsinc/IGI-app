import React from 'react';
import {View, ScrollView, TouchableOpacity, Image, Switch} from 'react-native';
import {
  InterRegular,
  InterSemiBold,
  Button,
  InputField,
  ValuePicker,
} from '../../../components';
import AutoInsuranceHeader from '../../../components/AutoInsuranceHeader';
import {formatCurrency} from '../../../utils';
import {icons} from '../../../assets';
import styles from './styles';

const InsurancePlansView = ({
  products,
  selectedPlan,
  discountCode,
  carTracker,
  trackerCompany,
  sumInsured,
  loading,
  trackerCompanyOptions,
  estimatedPremium,
  handlePlanSelection,
  handleDiscountCode,
  handleCarTrackerToggle,
  handleTrackerCompanyChange,
  handleSumInsuredChange,
  handleContinue,
}) => {
  const selectedPlanData = products.find(
    product => product.ProductId === selectedPlan,
  );

  return (
    <View style={styles.container}>
      <AutoInsuranceHeader />

      <ScrollView style={styles.content}>
        {products.map(product => (
          <TouchableOpacity
            key={product.ProductId}
            style={[
              styles.planCard,
              selectedPlan === product.ProductId && styles.selectedCard,
            ]}
            onPress={() => handlePlanSelection(product.ProductId)}>
            <View style={styles.planHeader}>
              <View style={styles.planTitleContainer}>
                <Image source={icons.shield} style={styles.shieldIcon} />
                <View style={styles.planHeadingContainer}>
                  <InterSemiBold name={product.Name} style={styles.planTitle} />
                  <InterRegular
                    name={product.ProductSubType}
                    style={styles.planSubtitle}
                  />
                </View>
              </View>

              <View
                style={[
                  styles.radioButton,
                  selectedPlan === product.ProductId && styles.selectedRadio,
                ]}>
                {selectedPlan === product.ProductId && (
                  <View style={styles.radioInner} />
                )}
              </View>
            </View>

            <InterSemiBold
              name={formatCurrency(product.BasePremium)}
              style={styles.planPrice}
            />
            <InterRegular name="per year" style={styles.priceLabel} />

            <View style={styles.featuresContainer}>
              <InterRegular
                name={product.Description}
                style={styles.featureText}
              />
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.addOnsSection}>
          <InterSemiBold name="Add-ons" style={styles.sectionTitle} />

          <View style={styles.addonItem}>
            <View style={styles.addonInfo}>
              <Image source={icons.tracker} style={styles.trackerIcon} />
              <View>
                <InterSemiBold name="Car Tracker" style={styles.addonTitle} />
                <InterRegular name="+ PKR 7,000" style={styles.addonPrice} />
              </View>
            </View>
            <Switch
              value={carTracker}
              onValueChange={handleCarTrackerToggle}
              trackColor={{false: '#E0E0E0', true: '#4CAF50'}}
              thumbColor={carTracker ? '#FFFFFF' : '#FFFFFF'}
            />
          </View>
          
          {carTracker && (
            <View style={styles.trackerDropdownContainer}>
              <InterRegular name="Select Tracker Company" style={styles.dropdownLabel} />
              <ValuePicker
                placeholder="Choose tracker company"
                value={trackerCompanyOptions.find(opt => opt.Code === trackerCompany)?.Name || ''}
                array={trackerCompanyOptions.map(option => ({
                  name: option.Name,
                  value: option.Code,
                }))}
                onPressValue={(item) => handleTrackerCompanyChange(item.value)}
              />
            </View>
          )}
        </View>

        <View style={styles.discountSection}>
          <InterSemiBold name="Sum Insured (PKR)" style={styles.sectionTitle} />
          <InputField
            placeholder="Enter sum insured amount"
            value={sumInsured}
            onChangeText={handleSumInsuredChange}
            keyboardType="numeric"
          />
        </View>
        
        <View style={styles.discountSection}>
          <InterSemiBold
            name="Apply Discount Code"
            style={styles.sectionTitle}
          />
          <View style={styles.discountRow}>
            <InputField
              placeholder="Enter code"
              value={discountCode}
              onChangeText={handleDiscountCode}
              containerStyle={styles.discountInput}
            />
            <TouchableOpacity style={styles.applyButton}>
              <InterSemiBold name="Apply" style={styles.applyText} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <View style={styles.summarySection}>
          <View style={styles.summaryRow}>
            <InterRegular
              name="Estimated Premium"
              style={styles.summaryLabel}
            />
            <InterSemiBold
              name={formatCurrency(estimatedPremium)}
              style={styles.summaryValue}
            />
          </View>
        </View>
        <Button
          name="Next"
          onPress={handleContinue}
          disabled={loading || !selectedPlan || !sumInsured}
          loading={loading}
        />
      </View>
    </View>
  );
};

export default InsurancePlansView;
