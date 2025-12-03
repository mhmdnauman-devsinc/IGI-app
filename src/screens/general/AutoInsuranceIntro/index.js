import React from 'react';
import AutoInsuranceIntroView from '../../../views/general/AutoInsuranceIntroView';
import useAutoInsuranceIntroViewModel from '../../../viewmodels/general/useAutoInsuranceIntroViewModel';

const AutoInsuranceIntro = () => {
  const {states, actions} = useAutoInsuranceIntroViewModel();
  return <AutoInsuranceIntroView {...states} {...actions} />;
};

export default AutoInsuranceIntro;