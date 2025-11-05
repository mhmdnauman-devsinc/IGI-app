import {useCallback, useLayoutEffect, useMemo, useState} from 'react';
import {COLORS, formatCurrency} from '../utils';
import {useSelector} from 'react-redux';
import {Toast, getMessage} from '../api/APIHelpers';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';

const usePremiumHistoryModelView = ({navigation}) => {
  const perPageOptions = useMemo(() => {
    return [5, 10, 15, 20];
  }, []);
  const [data, setData] = useState([]);
  const [details, setDetails] = useState(null);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const {selectedPolicy, selectedPolicyObject} = useSelector(
    state => state.general,
  );
  const [showDropDownModal, setShowDropDownModal] = useState(false);
  const [dropDownFor, setDropDownFor] = useState(false);
  const [perPage, setPerPage] = useState(perPageOptions[0]);

  useLayoutEffect(() => {
    if (selectedPolicyObject?.company === 'Takaful') {
      navigation.setOptions({headerTitle: 'Contribution History'});
    } else {
      navigation.setOptions({headerTitle: 'Premium History'});
    }
  }, [selectedPolicyObject, navigation]);

  useFocusEffect(
    useCallback(() => {
      loadData(1, 5);
    }, []),
  );

  const loadData = async (pageNo, pageSize) => {
    try {
      setLoading(true);
      let apiData = {
        policyNumber: selectedPolicy,
        currentpage: pageNo,
      };
      if (pageSize) {
        apiData = {...apiData, pageSize};
      }
      const res = await post(endpoints.premiumHistory.history, apiData, false);
      if (res?.success) {
        setPagination(res?.data?.pagination);
        setData(res?.data?.premiumHistoriesLists);
        setDetails({
          issueDate: res?.data?.issueDate,
          dueDate: res?.data?.dueDate,
          duePremium: res?.data?.duePremium,
          totalAmountPaid: res?.data?.totalAmountPaid,
        });
      } else {
        throw new Error(getMessage(res?.message));
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };
  const onPressIncDec = type => {
    if (type == 'inc') {
      if (page < pagination?.totalPages) {
        setPage(page + 1);
        loadData(page + 1, perPage);
      }
    } else {
      if (page > 1) {
        setPage(page - 1);
        loadData(page - 1, perPage);
      }
    }
  };

  const onSelectType = type => {
    setShowDropDownModal(true);
    setDropDownFor(type);
  };
  const boxes = [
    {
      id: 1,
      label: 'Premium Paid',
      value: formatCurrency(details?.totalAmountPaid),
      backgroundColor: COLORS.roundedCircle,
      borderColor: COLORS.borderColorLight,
      // text: 'as 0f 01-November 2023',
    },
    {
      id: 2,
      label:
        selectedPolicyObject?.company === 'Takaful'
          ? 'Due Contribution'
          : 'Due Premium',
      value: formatCurrency(details?.duePremium),
      backgroundColor: COLORS.borderColorLight + '88',
      borderColor: COLORS.borderColorLight,
      // text: 'as of 01-December 2023',
    },
    {
      id: 3,
      label: 'Issue Date  ',
      value:
        details?.issueDate &&
        moment(details?.issueDate, 'YYYY-MM-DD').format('DD-MMM-YYYY'),
      backgroundColor: COLORS.borderColorLight + '88',
      borderColor: COLORS.borderColorLight,
      // text: 'as of 01-Dec  ember 2023',
    },
    {
      id: 4,
      label: 'Due Date',
      backgroundColor: COLORS.boxColor3,
      value:
        details?.dueDate &&
        moment(details?.dueDate, 'YYYY-MM-DD').format('DD-MMM-YYYY'),
      borderColor: COLORS.lineColor,
      // text: 'placeholder text here',
    },
  ];
  const onSelectValue = value => {
    setShowDropDownModal(false);
    if (dropDownFor !== 'Page') {
      setPage(1);
      setPerPage(value);
      loadData(1, value);
    } else {
      setPage(value);
      loadData(value, perPage);
    }
  };
  return {
    states: {
      boxes: details?.dueDate
        ? moment(details.dueDate, 'YYYY-MM-DD').isAfter(
            moment().format('YYYY-MM-DD'),
          )
          ? boxes?.filter(box => box?.id !== 2)
          : boxes
        : boxes,
      pagination,
      data,
      details,
      loading,
      dropDownFor,
      perPageOptions,
      page,
      perPage,
      selectedPolicyObject,
      showDropDownModal,
    },
    functions: {
      onSelectValue,
      onPressIncDec,
      onSelectType,
    },
  };
};
export default usePremiumHistoryModelView;
