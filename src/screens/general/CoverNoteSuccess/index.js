import React from 'react';
import CoverNoteSuccessView from '../../../views/general/CoverNoteSuccessView';
import useCoverNoteSuccessViewModel from '../../../viewmodels/general/useCoverNoteSuccessViewModel';

const CoverNoteSuccess = () => {
  const {states, actions} = useCoverNoteSuccessViewModel();
  return <CoverNoteSuccessView {...states} {...actions} />;
};

export default CoverNoteSuccess;