import React from 'react';
import VitalityOverviewView from '../../views/VitalityOverviewView';
import useVitalityOverviewModel from '../../viewmodels/useVitalityOverviewModel';

const VitalityOverview = () => {
  const {states} = useVitalityOverviewModel();
  const {
    header,
    data,
    loading,
    policyDetails,
    vouchers,
    statusYears,
    vitailityData,
    financialStatusCards,
    selectedPolicyObject,
  } = states;
  return (
    <VitalityOverviewView
      financialStatusCards={financialStatusCards}
      vitailityData={vitailityData}
      loading={loading}
      statusYears={statusYears}
      vouchers={vouchers}
      data={data}
      header={header}
      policyDetails={policyDetails}
      selectedPolicyObject={selectedPolicyObject}
    />
  );
};

export default VitalityOverview;
