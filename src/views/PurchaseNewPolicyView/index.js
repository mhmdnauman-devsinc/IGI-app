import React from 'react';
import {ScrollView, View} from 'react-native';
import styles from './styles';
import FullScreenLoader from '../../components/FullScreenLoader';
import Stepper from './components/Stepper';
import {SuccessModal} from '../../components';

const PurchasePolicyView = ({
  loading,
  steps,
  currentStep,
  onDirectPressStep,
  showSuccessModal,
  onCloseModal,
  onPressContinue,
}) => {
  const StepComponent = steps[currentStep].component;
  const stepProps = steps[currentStep].props || {};
  return (
    <View style={styles.container}>
      <Stepper
        onDirectPressStep={onDirectPressStep}
        currentStep={currentStep}
        steps={steps}
      />
      <FullScreenLoader loading={loading} />
      <ScrollView
        showsHorizontalScrollIndicator={false}
        style={styles.subContainer}>
        <StepComponent {...stepProps} />
      </ScrollView>
      <SuccessModal
        onPressContinue={onPressContinue}
        onRequestClose={onCloseModal}
        message={'Purchase Plan request submitted successfully'}
        visible={showSuccessModal}
      />
    </View>
  );
};

export default PurchasePolicyView;
