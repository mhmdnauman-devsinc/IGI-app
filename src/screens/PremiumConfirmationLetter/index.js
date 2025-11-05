import React from 'react';
import PremiumConfirmationLetterView from '../../views/PremiumConfirmatonLetterView';
import usePremiumConfirmationLetterViewModel from '../../viewmodels/usePremiumConfirmationLetterViewModel';

const PremiumConfirmationLetter = ({navigation}) => {
  const {states, functions} = usePremiumConfirmationLetterViewModel({
    navigation,
  });
  const {policyList, selectedPolicy, loading, file} = states;
  const {onSelectPolicy, onPressDowload, onPressView} = functions;
  return (
    <PremiumConfirmationLetterView
      onSelectPolicy={onSelectPolicy}
      policyList={policyList}
      file={file}
      loading={loading}
      onPressDowload={onPressDowload}
      onPressView={onPressView}
      selectedPolicy={selectedPolicy}
    />
  );
};
export default PremiumConfirmationLetter;
