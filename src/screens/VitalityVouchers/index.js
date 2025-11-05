import React from 'react';
import VitalityVouchersView from '../../views/VitalityVouchersView';
import useVitalityVouchersViewModel from '../../viewmodels/useVitalityVouchersViewModel';

const VitalityVouchers = () => {
  const {states, functions} = useVitalityVouchersViewModel();
  const {data, loading} = states;
  const {toggleAccordion, onPressTerms} = functions;
  return (
    <VitalityVouchersView
      data={data}
      loading={loading}
      toggleAccordion={toggleAccordion}
      onPressTerms={onPressTerms}
    />
  );
};

export default VitalityVouchers;
