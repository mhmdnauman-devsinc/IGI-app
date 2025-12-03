import React from 'react';
import NetworkHospitalsView from '../../../views/general/NetworkHospitalsView';
import useNetworkHospitalsViewModel from '../../../viewmodels/general/useNetworkHospitalsViewModel';
import {useNavigation} from '@react-navigation/native';

const NetworkHospitals = () => {
  const navigation = useNavigation();
  const {states, actions} = useNetworkHospitalsViewModel();
  
  return (
    <NetworkHospitalsView
      {...states}
      {...actions}
      navigation={navigation}
    />
  );
};

export default NetworkHospitals;