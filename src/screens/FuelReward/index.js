import React from 'react';
import FuelRewardView from '../../views/FuelRewardView';
import useFuelRewardViewModel from '../../viewmodels/useFuelRewardViewModel';

const FuelReward = () => {
  const {states, functions} = useFuelRewardViewModel();
  const {earnPoints} = states;
  const {onPressTerms} = functions;
  return <FuelRewardView onPressTerms={onPressTerms} earnPoints={earnPoints} />;
};

export default FuelReward;
