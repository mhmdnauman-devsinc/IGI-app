import React from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import {InterRegular, InterSemiBold, BaseInsuranceScreen} from '../../../components';
import {icons} from '../../../assets';
import {INSURANCE_FLOWS} from '../../../config/insuranceFlows';
import styles from './styles';

const AutoInsuranceView = ({selectedType, handleTypeSelection, handleNext}) => {
  const insuranceTypes = [
    {
      id: 'takaful',
      title: 'Takaful Auto Insurance',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
      icon: icons.takaful,
    },
    {
      id: 'conventional',
      title: 'Conventional Auto Insurance',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
      icon: icons.conventional,
    },
  ];

  return (
    <BaseInsuranceScreen
      flowConfig={INSURANCE_FLOWS.AUTO}
      onButtonPress={handleNext}
      isButtonDisabled={!selectedType}>
      
      <InterSemiBold name="Select your Type" style={styles.sectionTitle} />

      {insuranceTypes.map(type => (
        <TouchableOpacity
          key={type.id}
          style={[
            styles.typeCard,
            selectedType === type.id && styles.selectedCard,
          ]}
          onPress={() => handleTypeSelection(type.id)}>
          <View style={styles.cardContent}>
            <View style={styles.textContainer}>
              <View style={styles.titleRow}>
                <View style={styles.iconContainer}>
                  <Image source={type.icon} style={styles.typeIcon} />
                </View>
                <InterSemiBold name={type.title} style={styles.typeTitle} />
              </View>
              <InterRegular
                name={type.description}
                style={styles.typeDescription}
              />
            </View>

            <View
              style={[
                styles.radioButton,
                selectedType === type.id && styles.selectedRadio,
              ]}>
              {selectedType === type.id && (
                <Image source={icons.generalTick} style={styles.checkIcon} />
              )}
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </BaseInsuranceScreen>
  );
};

export default AutoInsuranceView;
