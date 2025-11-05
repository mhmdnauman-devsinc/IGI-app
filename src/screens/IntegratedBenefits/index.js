import React from 'react';
import IntegratedBenefitsView from '../../views/IntegratedBenefitsView';
import useIntegratedViewModel from '../../viewmodels/useIntegratedViewModel';

const IntegratedBenefits = () => {
  const {states, functions} = useIntegratedViewModel();
  const {header, data, earnedBenefits, loading, vitalityStatus, statusWidth} =
    states;
  const {calculateEarnedBenefitsSum} = functions;
  return (
    <IntegratedBenefitsView
      earnedBenefits={earnedBenefits}
      loading={loading}
      vitalityStatus={vitalityStatus}
      statusWidth={statusWidth}
      data={data}
      calculateEarnedBenefitsSum={calculateEarnedBenefitsSum}
      header={header}
    />
  );
};

export default IntegratedBenefits;
