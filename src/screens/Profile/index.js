import React from 'react';
import ProfileView from '../../views/ProfileView';
import useProfileViewModel from '../../viewmodels/useProfileViewModel';

const Profile = () => {
  const {states, functions} = useProfileViewModel();
  const {promptImageOrCamera, onPressRemoveImage} = functions;
  const {
    data,
    loading,
    name,
    email,
    uploadLoading,
    user,
    selectedPolicyObject,
    removeLoading,
  } = states;
  return (
    <ProfileView
      name={name}
      email={email}
      loading={loading}
      data={data}
      user={user}
      promptImageOrCamera={promptImageOrCamera}
      uploadLoading={uploadLoading}
      selectedPolicyObject={selectedPolicyObject}
      removeLoading={removeLoading}
      onPressRemoveImage={onPressRemoveImage}
    />
  );
};
export default Profile;
