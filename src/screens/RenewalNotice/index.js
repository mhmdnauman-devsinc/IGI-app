import React from 'react';
import RenewalNoticeView from '../../views/RenewalNoticeView';
import useRenewalNoticeViewModel from '../../viewmodels/useRenewalNoticeViewModel';

const RenewalNotice = () => {
  const {functions, states} = useRenewalNoticeViewModel();
  const {handleModalVisibility, onSetValue} = functions;
  const {showModal, formValues, data, datesData} = states;
  return (
    <RenewalNoticeView
      showModal={showModal}
      data={data}
      onSetValue={onSetValue}
      formValues={formValues}
      datesData={datesData}
      handleModalVisibility={handleModalVisibility}
    />
  );
};
export default RenewalNotice;
