import React from 'react';
import SignupView from '../../../views/general/SignupView';
import useGeneralSignupViewModel from '../../../viewmodels/general/useGeneralSignupViewModel';

const GeneralSignup = () => {
  const {states} = useGeneralSignupViewModel();
  return <SignupView {...states} />;
};

export default GeneralSignup;