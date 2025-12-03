import React from 'react';
import InviteFriendView from '../../../views/general/InviteFriendView';
import useInviteFriendViewModel from '../../../viewmodels/general/useInviteFriendViewModel';
import {useNavigation} from '@react-navigation/native';

const InviteFriend = () => {
  const navigation = useNavigation();
  const {states, actions} = useInviteFriendViewModel();
  
  return (
    <InviteFriendView
      {...states}
      {...actions}
      navigation={navigation}
    />
  );
};

export default InviteFriend;