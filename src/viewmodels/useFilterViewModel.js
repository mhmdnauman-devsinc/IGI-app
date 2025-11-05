import {useCallback, useEffect, useState} from 'react';
import {get} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {useFocusEffect} from '@react-navigation/native';
import {Toast} from '../api/APIHelpers';

const useFilterViewModel = ({navigation, route}) => {
  const {data: _selecetdData} = route?.params || {};
  const [loading, setLaoding] = useState(false);
  const [data, setData] = useState(null);
  const [selectedValue, setSelectedValue] = useState(null);
  const [selectedDates, setSelectedDates] = useState({
    from: '',
    to: '',
  });

  useEffect(() => {
    if (_selecetdData?.selectedDates.from && _selecetdData?.to) {
      setSelectedDates({from: _selecetdData?.from, to: _selecetdData?.to});
    }
    if (_selecetdData?.selectedValue) {
      setSelectedValue(_selecetdData?.selectedValue);
    }
  }, [_selecetdData]);
  const loadData = async () => {
    try {
      setLaoding(true);
      const res = await get(endpoints.cashback.getVouhcerTypes);
      if (res?.success) {
        if (res?.data?.length > 0) {
          setData(
            res?.data?.filter(
              record =>
                record !== null && record !== undefined && record !== '',
            ),
          );
        }
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLaoding(false);
    }
  };
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  const onSelectValue = obj => {
    setSelectedValue(obj);
  };

  const onSelectDate = (key, value) => {
    setSelectedDates({...selectedDates, [key]: value});
  };

  const onPressApply = () => {
    if (selectedDates?.from && !selectedDates?.to) {
      Toast.error('Please Select End Date');
      return;
    }
    if (!selectedDates?.from && selectedDates?.to) {
      Toast.error('Please Select From Date');
      return;
    }
    navigation.navigate('VoucherInfo', {
      data: {
        selectedDates,
        selectedValue,
      },
    });
    return;
  };

  const onPressClear = () => {
    navigation.navigate('VoucherInfo', {
      data: {
        selectedDates: null,
        selectedValue: null,
      },
    });
  };
  return {
    states: {
      data,
      loading,
      selectedValue,
      selectedDates,
    },
    functions: {
      onSelectValue,
      onSelectDate,
      onPressApply,
      onPressClear,
    },
  };
};
export default useFilterViewModel;
