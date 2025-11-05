import React from 'react';
import ComplainManagmentView from '../../views/ComplainManagementView';
import useComplainModelView from '../../viewmodels/useComplainModelView';

const ComplainManagment = () => {
  const {functions, states} = useComplainModelView();
  const {handleModalVisibliy, onChangeValue, onPressSubmitComplain} = functions;
  const {showModal, loading, apiData, selectedPolicyObject} = states;
  return (
    <ComplainManagmentView
      handleModalVisibliy={handleModalVisibliy}
      showModal={showModal}
      loading={loading}
      onPressSubmitComplain={onPressSubmitComplain}
      onChangeValue={onChangeValue}
      apiData={apiData}
      selectedPolicyObject={selectedPolicyObject}
    />
  );
};
export default ComplainManagment;
