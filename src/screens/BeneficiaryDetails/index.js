import React from 'react';
import BeneficiaryDetailsView from '../../views/BeneficiaryDetailsView';
import useBeneficiaryDetails from '../../viewmodels/useBeneficiaryDetails';

const BeneficiaryDetails = () => {
  const {states} = useBeneficiaryDetails();
  const {data, loading, selectedPolicyObject} = states;
  return (
    <BeneficiaryDetailsView
      selectedPolicyObject={selectedPolicyObject}
      loading={loading}
      data={data}
    />
  );
};
export default BeneficiaryDetails;
