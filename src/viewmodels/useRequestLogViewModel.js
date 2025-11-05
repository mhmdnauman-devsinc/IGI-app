import {useCallback, useMemo, useState} from 'react';
import {post} from '../api/fetchHelpers';
import {Toast, getMessage} from '../api/APIHelpers';
import {endpoints} from '../api/config';
import {useFocusEffect} from '@react-navigation/native';

const useRequestLogViewModel = () => {
  const [totalPages, setTotalPages] = useState(null);
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selcetedTab, setSelectedTab] = useState('Service Requests');

  const tabs = useMemo(() => {
    return [
      'Service Requests',
      'Complaints',
      'Appointments',
      'Surrender Request',
      'Fund Switching',
    ];
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData(1, endpoints.serviceRequest.logs, selcetedTab);
      return () => {
        setData([]);
        setSelectedTab('Service Requests');
        setTotalPages(null);
        setPage(1);
      };
    }, []),
  );

  const onPressTab = async tab => {
    try {
      setSelectedTab(tab);
      setData([]);
      setTotalPages(null);
      setPage(1);
      if (tab === 'Service Requests') {
        await loadData(1, endpoints.serviceRequest.logs, tab);
      }
      if (tab === 'Complaints') {
        await loadData(1, endpoints.complain.logs, tab);
      }
      if (tab === 'Appointments') {
        await loadData(1, endpoints.appointment.logs, tab);
      }
      if (tab == 'Surrender Request') {
        await loadData(1, endpoints.surrender.logs, tab);
      }
      if (tab == 'Fund Switching') {
        await loadData(1, endpoints.funds.getLogs, tab);
      }
    } catch (e) {
      Toast.error(getMessage(e));
    }
  };

  const loadData = async (pageNo, api, tab) => {
    try {
      let apiData = {
        currentpage: pageNo,
        pageSize: 10,
      };
      setLoading(true);
      const res = await post(api, apiData, false);
      if (!res?.success) {
        throw new Error(res?.message);
      }
      let keyName =
        tab === 'Service Requests'
          ? 'serviceRequests'
          : tab === 'Complaints'
          ? 'complaintList'
          : tab === 'Appointments'
          ? 'appointmentList'
          : tab === 'Fund Switching'
          ? 'fundRequestList'
          : 'surrendersList';
      setTotalPages(res?.data?.pagination?.totalPages);
      if (pageNo > 1 && res?.data?.pagination?.totalPages >= pageNo) {
        setData(prevData => [...prevData, ...res?.data[keyName]]);
      } else {
        setData(res?.data[keyName]);
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);
      throw new Error(getMessage(e));
    }
  };

  const onEndReached = () => {
    if (page < totalPages && !loading) {
      setPage(page + 1);
      loadData(
        page + 1,
        selcetedTab === 'Service Requests'
          ? endpoints.serviceRequest?.logs
          : selcetedTab === 'Complaints'
          ? endpoints.complain?.logs
          : selcetedTab === 'Fund Switching'
          ? endpoints.funds.getLogs
          : selcetedTab === 'Appointments'
          ? endpoints.appointment.logs
          : endpoints.surrender.logs,
        selcetedTab,
      );
    }
  };
  return {
    states: {
      tabs,
      data,
      selcetedTab,
      loading,
    },
    functions: {
      onPressTab,
      onEndReached,
    },
  };
};
export default useRequestLogViewModel;
