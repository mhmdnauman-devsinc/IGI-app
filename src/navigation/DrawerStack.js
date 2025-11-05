/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eqeqeq */
import {
  DrawerContentScrollView,
  createDrawerNavigator,
} from '@react-navigation/drawer';
import Tabs from './Tabs';
import {Image, StyleSheet, View, TouchableOpacity} from 'react-native';
import {drawerIcons, icons, images} from '../assets';
import {vh, vw} from '../utils';
import {InterMedium, InterSemiBold} from '../components';
import Notifications from '../screens/Notifications';
import NavigationOptions from './NavigationOptions';
import {useDispatch, useSelector} from 'react-redux';
import {setToken, setUser} from '../redux/authSlice';
import {useEffect} from 'react';
import {setIncreseCount, setNotification} from '../redux/generalSlice';
import Toast from 'react-native-toast-message';
import {post} from '../api/fetchHelpers';
import {endpoints, pages_base_url} from '../api/config';
import {getToken} from '../utils/firebease';
import DeviceInfo from 'react-native-device-info';
import {getApp} from '@react-native-firebase/app';
import {getMessaging, onMessage} from '@react-native-firebase/messaging';
import PurchasePolicy from '../screens/PurchasePolicy';
import Pdf from '../screens/Pdf';
const DrawerStack = () => {
  const buildVersion = DeviceInfo.getBuildNumber();
  const Drawer = createDrawerNavigator();
  const dispatch = useDispatch();
  const {user} = useSelector(state => state.auth);
  const {selectedPolicyObject} = useSelector(state => state.general);
  let showAccountStatement = [
    'Single Premium Universal',
    'Single Premium Universal AVAP',
  ].includes(selectedPolicyObject?.productName.trimEnd())
    ? false
    : true;

  const routes = [
    {
      id: 1,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'Home',
      name: 'Home',
      icon: drawerIcons.home,
    },
    showAccountStatement && {
      id: 2,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'ServiceRequest',
      params: 'Account Statement',
      name: 'Account Statement',
      icon: drawerIcons.accountStatement,
    },
    {
      id: 3,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'BeneficiaryDetails',
      name: 'Beneficiary Details',
      icon: drawerIcons.beneficiaryDetails,
    },
    {
      id: 4,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'ProductDetail',
      name: 'Product Details',
      icon: drawerIcons.accountStatement,
    },
    {
      id: 5,
      mainParent: 'Tabs',
      stChild: 'PolicyStack',
      ndChild: 'Policy',
      name:
        selectedPolicyObject?.company === 'Takaful'
          ? 'My Memberships'
          : 'My Policies',
      icon: drawerIcons.accountStatement,
    },
    {
      id: 6,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'BookAppointment',
      name: 'Book an Appointment',
      icon: drawerIcons.bookAppt,
    },
    {
      id: 7,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'PaymentProcedure',
      name: 'Payment Procedure',
      icon: drawerIcons.payment,
    },

    {
      id: 8,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'PremiumHistory',
      name:
        selectedPolicyObject?.company === 'Takaful'
          ? 'Contribution History'
          : 'Premium History',
      icon: drawerIcons.premiumHistory,
    },
    {
      id: 9,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'ServiceRequest',
      name: 'Service Request',
      icon: drawerIcons.serviceRequest,
    },
    {
      id: 10,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'Surrender',
      name: 'Surrender Request',
      icon: drawerIcons.settings,
    },
    {
      id: 16,
      to: 'PurchasePolicy',
      name: 'Purchase Plan',
      icon: drawerIcons.policyPurchase,
    },
    {
      id: 11,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'RequestLogs',
      name: 'Request Logs',
      icon: drawerIcons.accountStatement,
    },
    {
      id: 12,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'ComlainManagment',
      name: 'Complaint',
      icon: drawerIcons.complain,
    },
    {
      id: 13,
      route: 'WebView',
      name: 'FAQ’s',
      params: pages_base_url + 'FAQs',
      icon: drawerIcons.faqs,
    },
    {
      id: 13,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'Settings',
      name: 'Settings',
      icon: drawerIcons.settings,
    },

    {
      id: 15,
      route: 'Login',
      name: 'Logout',
      icon: drawerIcons.logout,
    },
  ].filter(Boolean);
  useEffect(() => {
    const app = getApp();
    const messaging = getMessaging(app);
    const unsubscribe = onMessage(messaging, remoteMessage => {
      Toast.show({
        type: 'info',
        text1: 'Notification',
        text2: remoteMessage?.notification?.body,
      });

      dispatch(setIncreseCount());
    });
    return unsubscribe;
  }, []);

  const DrawerContent = ({navigation}) => {
    return (
      <DrawerContentScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.paddingBottom}>
        <TouchableOpacity
          onPress={() => navigation?.closeDrawer()}
          style={styles.closeView}>
          <Image style={styles.closeIcon} source={icons.close} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('Tabs', {
              screen: 'ProfileStack',
              params: {
                screen: 'Profile',
              },
            });
          }}
          style={[styles.row, {marginTop: 0}]}>
          <Image
            style={styles.userPlaceholder}
            source={
              user?.profileImage
                ? {uri: user?.profileImage}
                : images.userPlaceholder2
            }
          />

          <View style={styles.marginLeft}>
            <InterMedium
              style={styles.userDetails}
              numberOfLines={2}
              name={
                selectedPolicyObject?.policyOwnerName
                  ? typeof selectedPolicyObject?.policyOwnerName == 'string'
                    ? selectedPolicyObject?.policyOwnerName?.trim()
                    : null
                  : null
              }
            />
          </View>
        </TouchableOpacity>
        <InterMedium
          numberOfLines={2}
          style={[styles.userDetails, styles.marginLeft, {marginTop: vh * 2}]}
          name={`Version:${buildVersion}`}
        />
        <View style={styles.drawerContainer}>
          {routes?.map((route, index) => (
            <TouchableOpacity
              onPress={async () => {
                navigation.closeDrawer();
                if (route?.name === 'Logout') {
                  post(endpoints.auth.logout, getToken(), false);
                  setTimeout(() => {
                    dispatch(setUser(null));
                    dispatch(setNotification(0));
                    dispatch(setToken(null));
                  }, 500);
                  return;
                }
                if (route?.name === 'FAQ’s') {
                  let obj = {};
                  delete obj.value;
                  obj = {link: route?.params, title: "FAQ's"};
                  navigation.navigate(route?.route, obj);
                  return;
                }
                if (route?.to) {
                  navigation.navigate(route?.to);
                  return;
                }
                if (route?.mainParent && route?.stChild && route?.ndChild) {
                  let obj = {};
                  if (route?.params) {
                    obj = {
                      params: {value: route?.params},
                    };
                  }
                  navigation.navigate(route?.mainParent, {
                    screen: route?.stChild,
                    params: {
                      screen: route?.ndChild,
                      ...obj,
                    },
                  });
                  return;
                }
                if (route?.mainParent && route?.stChild && route?.params) {
                  navigation.navigate(route?.mainParent, {
                    screen: route?.stChild,
                    params: route?.params,
                  });
                  return;
                }
                navigation.navigate(route?.mainParent, {
                  screen: route?.stChild,
                });
                return;
                // let obj = {};
                // if (route?.params) {
                //   obj.value = route?.params;
                //   if (route?.name === 'FAQ’s') {
                //     delete obj.value;
                //     obj = {link: route?.params, title: "FAQ's"};
                //   }
                // } else {
                //   delete obj.value;
                // }
                // navigation.navigate(route?.route, obj);
              }}
              key={index}
              style={styles.row}>
              <Image style={styles.icon} source={route?.icon} />
              <InterSemiBold style={styles.routeName} name={route?.name} />
            </TouchableOpacity>
          ))}
        </View>
      </DrawerContentScrollView>
    );
  };

  return (
    <Drawer.Navigator
      drawerContent={DrawerContent}
      screenOptions={{
        drawerStyle: {
          width: '70%',
        },
        headerShown: false,
      }}
      initialRouteName="Tabs">
      <Drawer.Screen component={Tabs} name="Tabs" />
      <Drawer.Screen
        options={NavigationOptions}
        component={Notifications}
        name="Notifications"
      />
      <Drawer.Screen
        options={NavigationOptions}
        component={PurchasePolicy}
        name="PurchasePolicy"
      />
      <Drawer.Screen options={NavigationOptions} component={Pdf} name="Pdf" />
    </Drawer.Navigator>
  );
};

export default DrawerStack;

const styles = StyleSheet.create({
  drawerContainer: {
    width: '100%',
    paddingLeft: vw * 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: vh * 3,
  },
  icon: {
    height: vh * 2.4,
    resizeMode: 'contain',
    width: vw * 5,
  },
  routeName: {
    marginLeft: vw * 3,
    fontSize: vh * 1.6,
  },
  userPlaceholder: {
    height: vw * 15,
    borderRadius: (vw * 15) / 2,
    marginLeft: vw * 2,
    width: vw * 15,
  },
  marginLeft: {
    marginLeft: vw * 2,
  },
  userDetails: {
    width: '80%',
    fontSize: vh * 1.6,
    textAlign: 'left',
  },
  closeView: {
    alignSelf: 'flex-end',
    height: vw * 10,
    justifyContent: 'center',
    alignItems: 'center',
    width: vw * 10,
  },
  closeIcon: {
    width: '70%',
    height: '70%',
    resizeMode: 'contain',
  },
  paddingBottom: {
    paddingBottom: vh * 6,
  },
});
