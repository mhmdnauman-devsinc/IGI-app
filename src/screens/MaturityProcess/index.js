import React from 'react';
import MaturityProcessView from '../../views/MaturityProcessView';
import useSurrenderViewModel from '../../viewmodels/useSurrenderViewModel';

const MaturityProcess = () => {
  const {functions, states} = useSurrenderViewModel();
  const {agreed, showModal} = states;
  const {onPressCheckBox, handleModalVisibliy} = functions;
  return (
    <MaturityProcessView
      handleModalVisibliy={handleModalVisibliy}
      onPressCheckBox={onPressCheckBox}
      agreed={agreed}
      showModal={showModal}
    />
  );
};
export default MaturityProcess;
