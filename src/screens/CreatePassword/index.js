import React from 'react';
import CreatePasswordView from '../../views/CreatePasswordView';
import useCreatePasswordViewModel from '../../viewmodels/useCreatePasswordViewModel';

const CreatePassword = ({route}) => {
  const {functions, states} = useCreatePasswordViewModel({route});
  const {onPressCreatePassword, setConfirmPassword, setNewPassword} = functions;
  const {loading} = states;
  return (
    <CreatePasswordView
      setConfirmPassword={setConfirmPassword}
      setNewPassword={setNewPassword}
      loading={loading}
      onPressCreatePassword={onPressCreatePassword}
    />
  );
};
export default CreatePassword;
