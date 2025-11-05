import {useCallback, useState} from 'react';
import {LayoutAnimation} from 'react-native';
import {Toast, getMessage} from '../api/APIHelpers';
import {get} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {useFocusEffect} from '@react-navigation/native';

const useFaqsViewModel = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelecetdIndex] = useState(null);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await get(endpoints.general.faqs);
      if (res?.success) {
        setData(res?.data);
      } else {
        throw new Error(res?.message);
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const onPressQuestion = index => {
    if (selectedIndex !== null) {
      setSelecetdIndex(null);
    }
    if (selectedIndex == index) {
      setSelecetdIndex(null);
    } else {
      setSelecetdIndex(index);
    }
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  };
  return {
    states: {
      data,
      selectedIndex,
      loading,
    },
    functions: {
      onPressQuestion,
    },
  };
};
export default useFaqsViewModel;
