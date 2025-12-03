import React from 'react';
import VehicleDetailsView from '../../../views/general/VehicleDetailsView';
import useVehicleDetailsViewModel from '../../../viewmodels/general/useVehicleDetailsViewModel';

const VehicleDetails = () => {
  const {states, actions} = useVehicleDetailsViewModel();
  return <VehicleDetailsView {...states} {...actions} />;
};

export default VehicleDetails;