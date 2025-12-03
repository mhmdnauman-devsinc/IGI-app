import React from 'react';
import ProfileView from '../../../views/general/ProfileView';
import useGeneralProfileViewModel from '../../../viewmodels/general/useGeneralProfileViewModel';

const GeneralProfile = () => {
  const {states, actions} = useGeneralProfileViewModel();
  return <ProfileView {...states} {...actions} />;
};

export default GeneralProfile;


