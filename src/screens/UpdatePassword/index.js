import React from 'react';
import useUppdatePasswordViewModel from '../../viewmodels/useUpdatePasswordViewModel';
import UpdatePasswordView from '../../views/UpdatePasswordView';

const UpdatePassword = () => {
  const {functions, states} = useUppdatePasswordViewModel();
  const {onPressCreatePassword, onChangeText} = functions;
  const {loading, apiData} = states;
  return (
    <UpdatePasswordView
      onChangeText={onChangeText}
      loading={loading}
      apiData={apiData}
      onPressCreatePassword={onPressCreatePassword}
    />
  );
};
export default UpdatePassword;
