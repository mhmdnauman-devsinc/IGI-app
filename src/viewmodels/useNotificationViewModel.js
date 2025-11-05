import {useCallback, useState} from 'react';
import {Toast, getMessage} from '../api/APIHelpers';
import {endpoints} from '../api/config';
import {post} from '../api/fetchHelpers';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {setDecreseCount, setNotification} from '../redux/generalSlice';

const useNotificationsViewModel = () => {
  const {unreadNotification} = useSelector(state => state.general);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);
  const [selectedNotifiaction, setSelectedNotification] = useState(null);
  const [markLoading, setMarkLoading] = useState(false);
  const [totalPage, setTotalPages] = useState(null);
  const loadData = async pageNo => {
    try {
      let apiData = {
        currentpage: pageNo,
        pageSize: 10,
      };
      setLoading(true);
      const res = await post(endpoints.auth.notifications, apiData, false);
      if (!res?.success) {
        throw new Error(getMessage(e));
      }
      dispatch(setNotification(res?.data?.unreadNotification));
      setTotalPages(res?.data?.pagination?.totalPages);
      if (res?.data?.notificationList?.length > 0) {
        if (pageNo > 1 && res?.data?.pagination?.totalPages >= pageNo) {
          setData([...data, ...res?.data?.notificationList]);
        } else {
          setData(res?.data?.notificationList);
        }
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };
  useFocusEffect(
    useCallback(() => {
      loadData(1);
      return () => {
        setPage(1);
        setTotalPages(null);
        setData([]);
      };
    }, []),
  );

  const onEndReached = () => {
    if (page < totalPage && !loading) {
      setPage(page + 1);
      loadData(page + 1);
    }
  };

  const markAllAsRead = async () => {
    try {
      const res = await post(endpoints.auth.readNotifications, {}, false);
      if (!res?.success) {
        throw new Error(res?.message);
      }
      setTotalPages(null);
      setPage(1);
      loadData(1);
    } catch (e) {
      Toast.error(getMessage(e));
    }
  };

  const onPressMarkRead = async id => {
    try {
      setMarkLoading(true);
      setSelectedNotification(id);
      const res = await post(endpoints.auth.readNotification, id, false);
      if (res?.success) {
        dispatch(setDecreseCount());
        setTotalPages(null);
        setPage(1);
        loadData(1);
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setMarkLoading(false);
    }
  };

  // const data = [
  //   {
  //     title: 'Loan Request',
  //     body: 'Your application status awaits, check now.',
  //     createdAt: 'Friday at 11:30 AM',
  //   },
  //   {
  //     title: 'Life insurance installment due',
  //     body: 'Ensure coverage, pay your premium now.',
  //     createdAt: 'Thursdays at 9:30 AM',
  //   },
  //   {
  //     title: 'Beneficiary details updated',
  //     body: 'Beneficiary details records are now updated.',
  //     createdAt: 'Wednesday at 10:45 AM',
  //   },
  //   {
  //     title: 'Maturity process',
  //     body: 'Affidavit updated. Stay informed!',
  //     createdAt: 'Tuesday at 10:30 AM',
  //     isIcon: true,
  //     fileName: 'affidavit-update.pdf',
  //   },
  //   {
  //     title: 'Life insurance installment due',
  //     body: 'Ensure coverage, pay your premium now.',
  //     createdAt: 'Tuesday at 10:30 AM',
  //   },
  //   {
  //     title: 'Partial Surrender',
  //     body: 'Affidavit updated. Stay informed!  ',
  //     createdAt: 'Monday at 10:30 AM',
  //     isIcon: true,
  //     fileName: 'partial-surrender.pdf',
  //   },
  // ];
  return {
    states: {
      data,
      page,
      loading,
      selectedNotifiaction,
      unreadNotification,
      markLoading,
    },
    functions: {
      onEndReached,
      markAllAsRead,
      onPressMarkRead,
    },
  };
};
export default useNotificationsViewModel;
