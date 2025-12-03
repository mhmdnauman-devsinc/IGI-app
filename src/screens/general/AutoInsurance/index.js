import React from 'react';
import AutoInsuranceView from '../../../views/general/AutoInsuranceView';
import useAutoInsuranceViewModel from '../../../viewmodels/general/useAutoInsuranceViewModel';

const AutoInsurance = () => {
  const {states, actions} = useAutoInsuranceViewModel();
  return <AutoInsuranceView {...states} {...actions} />;
};

export default AutoInsurance;