import React from 'react';
import InsurancePlansView from '../../../views/general/InsurancePlansView';
import useInsurancePlansViewModel from '../../../viewmodels/general/useInsurancePlansViewModel';

const InsurancePlans = () => {
  const {states, actions} = useInsurancePlansViewModel();
  return <InsurancePlansView {...states} {...actions} />;
};

export default InsurancePlans;