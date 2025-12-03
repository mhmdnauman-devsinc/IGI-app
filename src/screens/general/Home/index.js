import React from 'react';
import HomeView from '../../../views/general/HomeView';
import useGeneralHomeViewModel from '../../../viewmodels/general/useGeneralHomeViewModel';

const GeneralHome = () => {
  const {states} = useGeneralHomeViewModel();
  return <HomeView {...states} />;
};

export default GeneralHome;
