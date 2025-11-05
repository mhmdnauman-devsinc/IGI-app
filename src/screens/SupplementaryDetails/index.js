import React from 'react';
import SupplementaryDetailsView from '../../views/SupplementaryDetailsView';
import useSupplementaryDetails from '../../viewmodels/useSupplementaryDetails';

const SupplementaryDetails = () => {
  const {states} = useSupplementaryDetails();
  const {data, loading} = states;
  return <SupplementaryDetailsView loading={loading} data={data} />;
};
export default SupplementaryDetails;
