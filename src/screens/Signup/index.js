import React from 'react';
import SignupView from '../../views/SignupView';
import useSignupViewModel from '../../viewmodels/useSignupViewModel';

const Signup = () => {
  const {functions, refs, state} = useSignupViewModel();
  const {
    onPressSignup,
    onSubmitCnic,
    onSubmitEmail,
    onPressLoginNow,
    onChangeText,
  } = functions;
  const {emailRef, contactRef} = refs;
  const {loading, apiData} = state;
  return (
    <SignupView
      emailRef={emailRef}
      contactRef={contactRef}
      onSubmitEmail={onSubmitEmail}
      onSubmitCnic={onSubmitCnic}
      onPressSignup={onPressSignup}
      onChangeText={onChangeText}
      onPressLoginNow={onPressLoginNow}
      loading={loading}
      apiData={apiData}
    />
  );
};
export default Signup;
