import React from 'react';
import PoliciesView from '../../views/PoliciesView';
import usePolicyModelView from '../../viewmodels/usePolicyModelView';

const Policies = ({navigation}) => {
  const {states} = usePolicyModelView({navigation});
  const {data, loading} = states;
  return <PoliciesView loading={loading} data={data} />;
};

export default Policies;
