/* eslint-disable no-undef */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react-hooks/rules-of-hooks */
import {
  Image,
  LayoutAnimation,
  Modal,
  Platform,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {COLORS, vh, vw} from '../utils';
import {icons, images} from '../assets';
import {fonts} from '../assets/fonts';
import {InterBold, InterRegular} from '../components';
import {useDispatch, useSelector} from 'react-redux';
import {useState} from 'react';
import {setPolicy, setSelectedPolicyObject} from '../redux/generalSlice';
import VitalityOverview from '../screens/VitalityOverview';

const title = {
  SupplementaryDetails: 'Supplementary Details',
  PersonalInfo: 'Personal Details',
  BeneficiaryDetails: 'Beneficiary Details',
  ServiceRequest: 'Service Request',
  BookAppointment: 'Book An Appointment',
  PaymentProcedure: 'Online Payment',
  VitalityMemberShip: 'Vitality membership',
  PremiumHistory: 'Premium History',
  ComlainManagment: 'Complaint Management',
  Surrender: 'Surrender',
  MaturityProcess: 'Maturity Process',
  Faqs: 'FAQ’s',
  ContactDetails: 'Contact Details',
  Settings: 'Settings',
  ProductDetail: 'Product details',
  TermsAndConditions: 'Terms & Conditions',
  Policy: 'My Policies',
  Notifications: 'Notifications',
  Profile: 'Profile',
  WebView: 'Webview',
  RequestLogs: 'Request Logs',
  IntegratedBenefits: 'Integrated Benefits',
  Cashbacks: 'Cash Backs',
  VitalityVouchers: 'Vitality Vouchers',
  Ziara: 'Ziara',
  PurchasePolicy: 'Purchase Plan',
  TriFit: 'Tri Fit',
  MobileWallet: 'Mobile Wallet',
  FuelReward: 'Fuel Reward',
  Emirates: 'Emirates',
  VoucherInfo: 'Voucher Information',
  WeeklyRewards: 'Weekly Rewards',
  FundsSwitching: 'Funds Switching Request',
  UpdatePassword: 'Update Password',
  Filters: 'Filters',
  PremiumConfirmationLetter: 'Premium Confirmation Letter',
 VitalityOverview : "Vitality Overview"
};

const backButtonRoutes = {
  Home: true,
};

const getHeaderTitle = props => {
  if (props?.route?.name === 'Pdf') {
    return props?.route?.params?.screenName;
  }
  if (title[props?.route?.name]) {
    return title[props?.route?.name];
  }
  return '';
};

const headerLeft = props => {
  const [showDropDown, setShowDropDown] = useState(false);
  const {user} = useSelector(state => state.auth);
  const {selectedPolicy, unreadNotification} = useSelector(
    state => state.general,
  );
  const dispatch = useDispatch();
  if (props?.route?.name === 'Home') {
    return (
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => props?.navigation?.openDrawer()}
          style={[styles.drawerIconContainer, {marginLeft: vw * 2}]}>
          <Image style={styles.drawerIcon} source={icons.drawer} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => props?.navigation?.navigate('Notifications')}
          style={styles.drawerIconContainer}>
          <Image style={styles.drawerIcon} source={icons.notification} />
          {unreadNotification > 0 && (
            <View style={styles.notificationCount}>
              <InterBold
                style={styles.countText}
                name={unreadNotification ?? 0}
              />
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setShowDropDown(!showDropDown);
            LayoutAnimation.configureNext({
              duration: 300,
              create: {
                type: LayoutAnimation.Types.easeInEaseOut,
                property: LayoutAnimation.Properties.opacity,
              },
              update: {
                type: LayoutAnimation.Types.easeInEaseOut,
              },
            });
          }}
          style={[styles.row, {marginLeft: vw * 2, marginTop: vh}]}>
          <InterBold
            style={styles.policyName}
            name={selectedPolicy ?? 'Select Policy'}
          />
          <Image style={styles.dropDownIcon} source={icons.arrowDown} />
        </TouchableOpacity>

        <Modal transparent visible={showDropDown} statusBarTranslucent>
          <TouchableWithoutFeedback onPress={() => setShowDropDown(false)}>
            <View style={styles.modalContainer}>
              <View style={styles.absoluteView}>
                {user?.policyList?.map((policy, index) => (
                  <TouchableOpacity
                    onPress={() => {
                      dispatch(setPolicy(policy?.policyNumber));
                      dispatch(setSelectedPolicyObject(policy));
                      setShowDropDown(false);
                    }}
                    key={index}
                    style={styles.policyDropDown}>
                    <InterRegular
                      style={styles.policyName}
                      name={policy?.policyNumber}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </View>
    );
  }
  if (!backButtonRoutes[props?.route?.name]) {
    return (
      <TouchableOpacity
        onPress={() => props.navigation.goBack()}
        style={styles.cross}>
        <Image style={styles.inherit} source={icons.backIcon} />
      </TouchableOpacity>
    );
  }
};

const headerRight = props => {
  if (props?.route?.name === 'Home') {
    return (
      <View style={styles.logoContainer}>
        <Image style={styles.inheritLogo} source={images.logo} />
      </View>
    );
  }
  return '';
};

export default NavigationOptions = props => {
  return {
    headerShown: true,
    headerTitleStyle: styles.headerTitleStyle,
    headerTitleAlign: 'left',
    headerRight: () => headerRight(props),
    headerLeft: () => headerLeft(props),
    headerStyle: {
      elevation: 0,
      shadowOpacity: 0,
      borderBottomWidth: 1,
      borderColor: COLORS.lightCream,
      height: 70,
    },
    headerTitle: getHeaderTitle(props),
  };
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    marginLeft: vw * 4,
    resizeMode: 'contain',
    height: vw * 20,
    width: vw * 40,
  },
  profile: {
    marginRight: vw * 4,
    height: vw * 12,
    width: vw * 12,
    borderRadius: (vw * 12) / 2,
  },
  logoContainer: {
    marginTop: vh * 2,
    marginRight: vw * 4,
    resizeMode: 'contain',
    height: vh * 5,
    width: vw * 25,
  },
  inherit: {
    height: '40%',
    width: '40%',
    resizeMode: 'contain',
  },
  inheritLogo: {
    height: '80%',
    width: '80%',
    resizeMode: 'contain',
  },
  cross: {
    borderColor: COLORS.backIconBorderColor,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: vw * 3,
    marginLeft: vw * 4,
    width: vw * 10,
    height: vw * 10,
  },
  headerTitleStyle: {
    marginLeft: vw * 2,
    textTransform: 'uppercase',
    fontSize: vh * 2,
    fontFamily: fonts.inter.bold,
  },
  drawerIconContainer: {
    marginTop: vh * 2,
    height: vh * 4,
    width: vw * 10,
  },
  drawerIcon: {
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
  },
  notificationCount: {
    height: vw * 5,
    width: vw * 5,
    borderRadius: (vw * 5) / 2,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: vh * 2,
    right: 0,
    borderWidth: 2,
    borderColor: COLORS.white,
    backgroundColor: COLORS.buttonColor,
  },
  countText: {
    fontSize: vh * 1.2,
    color: COLORS.white,
  },
  policyName: {
    marginLeft: vw * 2,
    marginVertical: vh,
    fontSize: vh * 1.7,
    textAlign: 'left',
  },
  dropDownIcon: {
    height: vh * 2,
    resizeMode: 'contain',
    width: vw * 6,
  },
  absoluteView: {
    width: vw * 30,
    position: 'absolute',
    left: vw * 25,
    zIndex: 2,
    borderRadius: vw * 2,
    top: Platform.OS === 'ios' ? vh * 12 : vh * 9,
    backgroundColor: COLORS.white,
  },
  policyDropDown: {
    width: '100%',
    borderBottomWidth: 1,
    borderColor: COLORS.black + '22',
  },
  modalContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.black + '44',
  },
});
