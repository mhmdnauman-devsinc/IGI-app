import React from 'react';
import EmiratesView from '../../views/EmiratesView';
import useEmiratesViewModel from '../../viewmodels/useEmiratesViewModel';

const Emirates = () => {
  const {states, functions} = useEmiratesViewModel();
  const {
    data,
    header,
    secondHeader,
    businessData,
    businessHeader,
    discountsAvailed,
  } = states;
  const {onPressTerms} = functions;
  return (
    <EmiratesView
      data={data}
      header={header}
      secondHeader={secondHeader}
      businessData={businessData}
      businessHeader={businessHeader}
      discountsAvailed={discountsAvailed}
      onPressTerms={onPressTerms}
    />
  );
};

export default Emirates;
