import React from 'react';
import ZiaraView from '../../views/ZiaraView';
import useZiaraViewModel from '../../viewmodels/useZiaraViewModel';

const Ziara = () => {
  const {states, functions} = useZiaraViewModel();
  const {
    eligibilityRequirements,
    vitalityDiscounts,
    bookingTerms,
    discountsAvailed,
  } = states;
  const {onPressTerms, onPressCreatePackage} = functions;
  return (
    <ZiaraView
      eligibilityRequirements={eligibilityRequirements}
      vitalityDiscounts={vitalityDiscounts}
      bookingTerms={bookingTerms}
      discountsAvailed={discountsAvailed}
      onPressTerms={onPressTerms}
      onPressCreatePackage={onPressCreatePackage}
    />
  );
};
export default Ziara;
