import React from 'react';
import TriFitView from '../../views/TriFitView';
import useTrifitViewModel from '../../viewmodels/useTrifitViewModel';

const TriFit = () => {
  const {states, functions} = useTrifitViewModel();
  const {features} = states;
  const {onPressTerms} = functions;
  return <TriFitView onPressTerms={onPressTerms} features={features} />;
};

export default TriFit;
