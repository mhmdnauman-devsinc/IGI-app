import {
  Platform,
  PermissionsAndroid,
  StatusBar,
  StyleSheet,
  Linking,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import MainStack from './src/navigation/MainStack';
import Toast from 'react-native-toast-message';
import {Provider} from 'react-redux';
import {persistor, store} from './src/redux';
import {PersistGate} from 'redux-persist/integration/react';
import {getApp} from '@react-native-firebase/app';
import {
  getMessaging,
  requestPermission,
  getToken,
  AuthorizationStatus,
} from '@react-native-firebase/messaging';
import {setToken} from './src/utils/firebease';
import {COLORS} from './src/utils';
import {SafeAreaView} from 'react-native-safe-area-context';
import SpInAppUpdates, {IAUUpdateKind} from 'sp-react-native-in-app-updates';
import UpdateVersionModal from './src/components/UpdateVersionModal';

const App = () => {
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  useEffect(() => {
    const inAppUpdates = new SpInAppUpdates(false);
    inAppUpdates
      .checkNeedsUpdate()
      .then(result => {
        if (result.shouldUpdate) {
          let updateOptions = {};
          if (Platform.OS === 'android') {
            updateOptions = {
              updateType: IAUUpdateKind.FLEXIBLE,
            };
            inAppUpdates.startUpdate(updateOptions);
          } else {
            setShowUpdateModal(true);
          }
        }
      })
      .catch(e => {
        console.log('Error', e);
      });
    requestPermissionHandler()
      .then(bool => {
        if (bool) {
          const messagingInstance = getMessaging(getApp());
          getToken(messagingInstance)
            .then(token => {
              setToken(token);
            })
            .catch(e => {
              console.log(e);
            });
        }
      })
      .catch(e => {
        console.log('E', e);
      });
  }, []);

  const requestPermissionHandler = async () => {
    let allowed = false;
    if (Platform.OS === 'ios') {
      const messagingInstance = getMessaging(getApp());
      const authStatus = await requestPermission(messagingInstance);
      const enabled =
        authStatus === AuthorizationStatus.AUTHORIZED ||
        authStatus === AuthorizationStatus.PROVISIONAL;
      if (enabled) {
        allowed = true;
      }
    } else {
      if (Platform.Version >= 33) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          allowed = true;
        }
      } else {
        allowed = true;
      }
    }
    return allowed;
  };

  const openAppStore = async () => {
    setShowUpdateModal(false);
    const url = 'itms-apps://apps.apple.com/app/id6503698678';
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        await Linking.openURL('https://apps.apple.com/app/id6503698678');
      }
    } catch (err) {
      console.error('Error opening App Store:', err);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Provider store={store}>
        <PersistGate persistor={persistor} loading={null}>
          <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
          <NavigationContainer>
            <MainStack />
            <Toast />
            <UpdateVersionModal
              onPressUpdate={() => {
                openAppStore();
              }}
              onPressClose={() => setShowUpdateModal(false)}
              visible={showUpdateModal}
            />
          </NavigationContainer>
        </PersistGate>
      </Provider>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
});
