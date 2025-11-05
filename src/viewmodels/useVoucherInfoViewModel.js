/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import {get, post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {getMessage, Toast} from '../api/APIHelpers';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';

const useVoucherInfoViewModel = ({navigation}) => {
  const [data, setData] = useState([]);
  const {selectedPolicy} = useSelector(state => state.general);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [voucherTypes, setVoucherTypes] = useState([]);
  const [totalSum, setTotalSum] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(null);
  const [selectedValue, setSelectedValue] = useState(null);
  const [selectedDates, setSelectedDates] = useState({
    from: '',
    to: '',
  });

  useEffect(() => {
    if (selectedDates?.from && selectedDates?.to) {
      reset();
      console.log(selectedDates);
      loadData(1, selectedDates);
    }
  }, [selectedDates]);

  const loadData = async (pageNo = 1, dateRange) => {
    try {
      let payload = {
        policyNumber: selectedPolicy,
        pagination: {
          currentpage: pageNo,
          pageSize: 10,
        },
      };

      if (search) {
        payload.pagination.searchString = search;
      }
      if (dateRange?.from && dateRange?.to) {
        payload.fromDate = moment(dateRange.from, 'DD-MM-YYYY').format(
          'YYYY-MM-DD',
        );
        payload.toDate = moment(dateRange.to, 'DD-MM-YYYY').format(
          'YYYY-MM-DD',
        );
      }
      console.log('payload', payload);
      setLoading(true);
      const res = await post(
        endpoints.cashback.vitalityVouchers,
        payload,
        false,
      );
      setTotalSum(res?.data?.totalCash || 0);
      setTotalCount(res?.data?.pagination?.totalCount || 0);
      setTotalPages(res?.data?.pagination?.totalPages || 0);

      if (pageNo > 1) {
        setData(prev => [...prev, ...(res?.data?.voucherlist || [])]);
      } else {
        setData(res?.data?.voucherlist || []);
      }
    } catch (e) {
      setData([]);
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const getVouhcerTypes = async () => {
    try {
      const res = await get(endpoints.cashback.getVouhcerTypes);
      if (res?.success) {
        if (res?.data?.length > 0) {
          setVoucherTypes(
            res?.data?.filter(
              record =>
                record !== null && record !== undefined && record !== '',
            ),
          );
        }
      }
    } catch (e) {
      console.log('Error', e);
    }
  };

  useEffect(() => {
    if (search === null) return;
    const delay = setTimeout(() => {
      reset();
      loadData(1, selectedDates);
    }, 500);
    return () => clearTimeout(delay);
  }, [search]);

  useFocusEffect(
    useCallback(() => {
      loadData(1);
      getVouhcerTypes();
    }, []),
  );

  const reset = () => {
    setPage(1);
    setTotalCount(0);
    setTotalPages(1);
    setTotalSum(0);
    setData([]);
  };

  const onEndReached = () => {
    if (page < totalPages && !loading) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadData(nextPage);
    }
  };

  const onSelectValue = obj => {
    setSelectedValue(obj);
  };

  const onSelectDate = (key, value) => {
    setSelectedDates({...selectedDates, [key]: value});
  };

  const onPressResetAll = () => {
    reset();
    setSearch('');
    setSelectedValue(null);
    setSelectedDates({from: '', to: ''});
    if (search == '') {
      loadData(1);
    }
  };

  return {
    states: {
      data,
      loading,
      totalSum,
      search,
      totalCount,
      selectedValue,
      selectedDates,
      voucherTypes,
    },
    functions: {
      onEndReached,
      setSearch,
      onSelectValue,
      onSelectDate,
      onPressResetAll,
    },
  };
};

export default useVoucherInfoViewModel;
