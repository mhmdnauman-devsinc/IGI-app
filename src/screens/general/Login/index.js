import React from 'react';
import LoginView from '../../../views/general/LoginView';
import useGeneralLoginViewModel from '../../../viewmodels/general/useGeneralLoginViewModel';

const GeneralLogin = () => {
  const {states} = useGeneralLoginViewModel();
  return <LoginView {...states} />;
};

export default GeneralLogin;