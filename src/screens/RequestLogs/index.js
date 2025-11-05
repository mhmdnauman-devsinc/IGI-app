import React from 'react';
import RequestLogsView from '../../views/RequestLogsView';
import useRequestLogViewModel from '../../viewmodels/useRequestLogViewModel';

const RequestLogs = () => {
  const {states, functions} = useRequestLogViewModel();
  const {tabs, selcetedTab, data, loading} = states;
  const {onPressTab, onEndReached} = functions;
  return (
    <RequestLogsView
      selcetedTab={selcetedTab}
      onPressTab={onPressTab}
      tabs={tabs}
      onEndReached={onEndReached}
      loading={loading}
      data={data}
    />
  );
};
export default RequestLogs;
