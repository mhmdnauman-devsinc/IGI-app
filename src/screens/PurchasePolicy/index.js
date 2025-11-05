import React from 'react';
import PurchasePolicyView from '../../views/PurchaseNewPolicyView';
import usePurchasePoilicyViewModel from '../../viewmodels/usePurchasePolicyViewModel';

const PurchasePolicy = ({navigation}) => {
  const {states, functions} = usePurchasePoilicyViewModel({navigation});
  const {
    loading,
    data,
    policyType,
    selectedPlan,
    seletedPolicy,
    planDesc,
    steps,
    currentStep,
    showSuccessModal,
  } = states;
  const {onSelectValue, onCloseModal, onPressContinue} = functions;
  return (
    <PurchasePolicyView
      selectedPlan={selectedPlan}
      seletedPolicy={seletedPolicy}
      policyType={policyType}
      loading={loading}
      data={data}
      planDesc={planDesc}
      steps={steps}
      currentStep={currentStep}
      showSuccessModal={showSuccessModal}
      onSelectValue={onSelectValue}
      onCloseModal={onCloseModal}
      onPressContinue={onPressContinue}
    />
  );
};

export default PurchasePolicy;
