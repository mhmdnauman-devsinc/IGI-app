import React from 'react';
import ForgotPasswordView from '../../views/ForgotPasswordView';
import useForgotPasswrodViewModel from '../../viewmodels/useForgotPasswordViewModel';
const ForgotPassword = () => {
  const {functions, states} = useForgotPasswrodViewModel();
  const {onPressForgotPassword, onChangeText} = functions;
  const {email, loading} = states;
  return (
    <ForgotPasswordView
      onChangeText={onChangeText}
      email={email}
      loading={loading}
      onPressForgotPassword={onPressForgotPassword}
    />
  );
};
export default ForgotPassword;
