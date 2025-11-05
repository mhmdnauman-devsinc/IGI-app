import React from 'react';
import FundSwitchingView from '../../views/FundSwitchingView';
import useFundsSwitchingModel from '../../viewmodels/useFundsSwitchingModel';

const FundsSwitching = () => {
  const {states, functions} = useFundsSwitchingModel();
  const {
    policies,
    formData,
    utilizedFunds,
    fundsLoading,
    availableFunds,
    loading,
    showModal,
    message,
    showTermsCondition,
  } = states;
  const {
    hanldeValues,
    onPressAddMore,
    handleUtilizationValues,
    calculatePercentage,
    onPressClose,
    onPressSubmit,
    handleModalVisibility,
    onPressContinue,
    handleCheckBox,
    handleTermsModal,
  } = functions;
  return (
    <FundSwitchingView
      formData={formData}
      availableFunds={availableFunds}
      utilizedFunds={utilizedFunds}
      fundsLoading={fundsLoading}
      loading={loading}
      hanldeValues={hanldeValues}
      onPressAddMore={onPressAddMore}
      calculatePercentage={calculatePercentage}
      onPressClose={onPressClose}
      handleUtilizationValues={handleUtilizationValues}
      onPressSubmit={onPressSubmit}
      handleModalVisibility={handleModalVisibility}
      onPressContinue={onPressContinue}
      handleCheckBox={handleCheckBox}
      handleTermsModal={handleTermsModal}
      policies={policies}
      message={message}
      showModal={showModal}
      showTermsCondition={showTermsCondition}
    />
  );
};

export default FundsSwitching;
