import React from 'react';
import VitalityMemberShipView from '../../views/VitalityMemberShipView';
import useVitalityMemberShipViewModel from '../../viewmodels/useVitalityMemberShipViewModel';

const VitalityMemberShip = ({route}) => {
  const {functions, states} = useVitalityMemberShipViewModel({route});
  const {handleModalVisibility, onPressApplyMemberShip} = functions;
  const {showModal, data, loading, message} = states;
  return (
    <VitalityMemberShipView
      showModal={showModal}
      data={data}
      onPressApplyMemberShip={onPressApplyMemberShip}
      loading={loading}
      message={message}
      handleModalVisibility={handleModalVisibility}
    />
  );
};
export default VitalityMemberShip;
