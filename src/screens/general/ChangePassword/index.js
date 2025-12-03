import React from 'react';
import ChangePasswordView from '../../../views/general/ChangePasswordView';
import useGeneralChangePasswordViewModel from '../../../viewmodels/general/useGeneralChangePasswordViewModel';

const GeneralChangePassword = () => {
  const {states} = useGeneralChangePasswordViewModel();
  return <ChangePasswordView {...states} />;
};

export default GeneralChangePassword;