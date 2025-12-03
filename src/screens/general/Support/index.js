import React from 'react';
import CustomerSupportView from '../../../views/general/CustomerSupportView';
import useCustomerSupportViewModel from '../../../viewmodels/general/useCustomerSupportViewModel';
import {useNavigation} from '@react-navigation/native';

const GeneralSupport = () => {
  const navigation = useNavigation();
  const {states, actions} = useCustomerSupportViewModel();
  
  return (
    <CustomerSupportView
      {...states}
      {...actions}
      navigation={navigation}
    />
  );
};

export default GeneralSupport;


