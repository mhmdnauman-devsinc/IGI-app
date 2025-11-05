import {useFocusEffect} from '@react-navigation/native';
import {useCallback, useLayoutEffect, useState} from 'react';

const useWebViewModel = ({navigation, route}) => {
  const {title} = route?.params || {};
  const [loading, setLoading] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({headerTitle: title});
  }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
    }, []),
  );
  const onNavigate = state => {
    if (state?.url) {
      let url = state?.url?.split('/');
      if (
        url[url.length - 1] == 'PaymentSuccess' ||
        url[url.length - 1] == 'PaymentFailed'
      ) {
        setTimeout(() => {
          navigation.navigate('Home');
        }, 1500);
      }
    }
  };

  const onLoadEnd = () => {
    setLoading(false);
  };

  return {
    states: {
      loading,
    },
    functions: {
      onNavigate,
      onLoadEnd,
    },
  };
};
export default useWebViewModel;
