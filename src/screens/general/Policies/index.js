import React from 'react';
import PoliciesView from '../../../views/general/PoliciesView';
import usePoliciesViewModel from '../../../viewmodels/general/usePoliciesViewModel';

const GeneralPolicies = () => {
  const {states, actions} = usePoliciesViewModel();

  return (
    <PoliciesView
      loading={states.loading}
      policiesData={states.policiesData}
      summaryData={states.summaryData}
      selectedPolicy={states.selectedPolicy}
      modalVisible={states.modalVisible}
      onViewDetails={actions.handleViewDetails}
      onCloseModal={actions.handleCloseModal}
    />
  );
};

export default GeneralPolicies;


