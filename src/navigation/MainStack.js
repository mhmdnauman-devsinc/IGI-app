/* eslint-disable react-hooks/exhaustive-deps */
import {createStackNavigator} from '@react-navigation/stack';
import AuthStack from './AuthStack';
import DrawerStack from './DrawerStack';
import GeneralTabs from './general/GeneralTabs';
import {useDispatch, useSelector} from 'react-redux';
import {useEffect} from 'react';
import {get, post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {Toast, getMessage} from '../api/APIHelpers';
import {
  setNotification,
  setRequestTypes,
  setSettings,
} from '../redux/generalSlice';
import WebView from '../screens/WebView';
import NavigationOptions from './NavigationOptions';
import {EventRegister} from 'react-native-event-listeners';
import {setToken, setUser} from '../redux/authSlice';

const MainStack = () => {
  const Stack = createStackNavigator();
  const dispatch = useDispatch();
  const {selectedPolicy} = useSelector(state => state.general);
  const {user, token} = useSelector(state => state.auth);

  // useEffect(() => {
  //   if (token) {
  //     loadNotification();
  //   }
  //   loadSettings();
  // }, [token]);

  // useEffect(() => {
  //   if (token && selectedPolicy) {
  //     loadData();
  //   }
  // }, [token, selectedPolicy]);

  // EventRegister.addEventListener('throwOut', () => {
  //   dispatch(setUser(null));
  //   dispatch(setNotification(0));
  //   dispatch(setToken(null));
  // });

  const loadNotification = async () => {
    const _res = await post(
      endpoints.auth.notifications,
      {
        currentpage: 1,
        pageSize: 10,
      },
      false,
    );
    if (_res?.success) {
      dispatch(setNotification(_res?.data?.unreadNotification));
    }
  };
  const loadData = async () => {
    try {
      let res = await post(
        endpoints.general.requestTypes,
        selectedPolicy,
        false,
      );
      res = JSON.parse(res);
      if (res?.success) {
        dispatch(setRequestTypes(res?.data));
      }
    } catch (e) {
      Toast.error(getMessage(e));
    }
  };

  const loadSettings = async () => {
    try {
      const res = await get(endpoints.general.settings);
      if (res?.success) {
        dispatch(setSettings(res?.data));
      }
    } catch (e) {
      Toast.error(getMessage(e));
    }
  };

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {user && token ? (
        <>
          <Stack.Screen name="MainStack" component={GeneralTabs} />
          <Stack.Screen
            options={NavigationOptions}
            name="WebView"
            component={WebView}
          />
        </>
      ) : (
        <Stack.Screen name="AuthStack" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
};
export default MainStack;
