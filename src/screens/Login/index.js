import React from 'react';
import LoginView from '../../views/LoginView';
import useLoginViewModel from '../../viewmodels/useLoginViewModel';
const Login = () => {
  const {functions, refs, states} = useLoginViewModel();
  const {
    onPressSignup,
    onPressForogotPassword,
    onPressLogin,
    onSubmitEmail,
    onChangeText,
    onPressToucdId,
    onPressPurchase,
  } = functions;
  const {passwordRef} = refs;

  const {apiData, loading} = states;
  return (
    <LoginView
      onPressForogotPassword={onPressForogotPassword}
      onPressSignup={onPressSignup}
      onPressLogin={onPressLogin}
      passwordRef={passwordRef}
      onSubmitEmail={onSubmitEmail}
      onChangeText={onChangeText}
      apiData={apiData}
      loading={loading}
      onPressToucdId={onPressToucdId}
      onPressPurchase={onPressPurchase}
    />
  );
};
export default Login;
