import React from 'react';
import PersonalInfoView from '../../views/PersonalInfoView';
import usePersonalDetailsViewModel from '../../viewmodels/usePersonalDetailsViewModel';

const PersonalInfo = () => {
  const {states} = usePersonalDetailsViewModel();
  const {data, loading, selectedPolicyObject} = states;
  return (
    <PersonalInfoView
      selectedPolicyObject={selectedPolicyObject}
      loading={loading}
      data={data}
    />
  );
};

export default PersonalInfo;
