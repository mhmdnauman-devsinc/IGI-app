import React from 'react';
import CashbacksView from '../../views/CashbacksView';
import useCashbacksViewModel from '../../viewmodels/useCashbacksViewModel';

const Cashbacks = () => {
  const {states, functions} = useCashbacksViewModel();
  const {cashbackData, loading, showHistory} = states;
  const {onPressArrowIcon, onPressTerms} = functions;
  return (
    <CashbacksView
      showHistory={showHistory}
      onPressArrowIcon={onPressArrowIcon}
      onPressTerms={onPressTerms}
      cashbackData={cashbackData}
      loading={loading}
    />
  );
};
export default Cashbacks;
