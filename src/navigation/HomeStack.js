import {createStackNavigator} from '@react-navigation/stack';
import Home from '../screens/Home';
import SupplementaryDetails from '../screens/SupplementaryDetails';
import PersonalInfo from '../screens/PersonalInfo';
import BeneficiaryDetails from '../screens/BeneficiaryDetails';
import BookAppointment from '../screens/BookAppointment';
import OnlinePayment from '../screens/OnlinePayment';
import ComplainManagment from '../screens/ComplainManagement';
import ServiceRequest from '../screens/ServiceRequest';
import PremiumHistory from '../screens/PremiumHistory';
import VitalityMemberShip from '../screens/VitalityMembership';
import Surrender from '../screens/Surrender';
import Settings from '../screens/Settings';
import Faqs from '../screens/Faqs';
import TermsAndConditions from '../screens/TermsAndConditions';
import NavigationOptions from './NavigationOptions';
import MaturityProcess from '../screens/MaturityProcess';
import ProductDetails from '../screens/ProductDetails';
import UpdatePassword from '../screens/UpdatePassword';
import RequestLogs from '../screens/RequestLogs';
import IntegratedBenefits from '../screens/IntegratedBenefits';
import Cashbacks from '../screens/Cashbacks';
import VitalityVouchers from '../screens/VitalityVouchers';
import Ziara from '../screens/Ziara';
import TriFit from '../screens/TriFit';
import MobileWallet from '../screens/MobileWallet';
import FuelReward from '../screens/FuelReward';
import Emirates from '../screens/Emirates';
import WeeklyRewards from '../screens/WeeklyRewards';
import VoucherInfo from '../screens/VoucherInfo';
import FundsSwitching from '../screens/FundsSwitching';
import Filters from '../screens/Filters';
import PremiumConfirmationLetter from '../screens/PremiumConfirmationLetter';
import VitalityOverview from '../screens/VitalityOverview';

const HomeStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator screenOptions={NavigationOptions}>
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen
        name="SupplementaryDetails"
        component={SupplementaryDetails}
      />
      <Stack.Screen name="PersonalInfo" component={PersonalInfo} />
      <Stack.Screen name="BeneficiaryDetails" component={BeneficiaryDetails} />
      <Stack.Screen name="BookAppointment" component={BookAppointment} />
      <Stack.Screen name="PaymentProcedure" component={OnlinePayment} />
      <Stack.Screen name="ComlainManagment" component={ComplainManagment} />
      <Stack.Screen name="ServiceRequest" component={ServiceRequest} />
      <Stack.Screen name="PremiumHistory" component={PremiumHistory} />
      <Stack.Screen name="VitalityMemberShip" component={VitalityMemberShip} />
      <Stack.Screen name="Surrender" component={Surrender} />
      <Stack.Screen name="Settings" component={Settings} />
      <Stack.Screen name="Faqs" component={Faqs} />
      <Stack.Screen name="TermsAndConditions" component={TermsAndConditions} />
      <Stack.Screen name="MaturityProcess" component={MaturityProcess} />
      <Stack.Screen name="ProductDetail" component={ProductDetails} />
      <Stack.Screen name="UpdatePassword" component={UpdatePassword} />
      <Stack.Screen name="RequestLogs" component={RequestLogs} />
      <Stack.Screen name="IntegratedBenefits" component={IntegratedBenefits} />
      <Stack.Screen name="VitalityOverview" component={VitalityOverview}  />
      <Stack.Screen name="Cashbacks" component={Cashbacks} />
      <Stack.Screen name="VitalityVouchers" component={VitalityVouchers} />
      <Stack.Screen name="Ziara" component={Ziara} />
      <Stack.Screen name="TriFit" component={TriFit} />
      <Stack.Screen name="MobileWallet" component={MobileWallet} />
      <Stack.Screen name="FuelReward" component={FuelReward} />
      <Stack.Screen name="Emirates" component={Emirates} />
      <Stack.Screen name="WeeklyRewards" component={WeeklyRewards} />
      <Stack.Screen name="VoucherInfo" component={VoucherInfo} />
      <Stack.Screen name="FundsSwitching" component={FundsSwitching} />
      <Stack.Screen
        name="PremiumConfirmationLetter"
        component={PremiumConfirmationLetter}
      />
      <Stack.Screen name="Filters" component={Filters} />
    </Stack.Navigator>
  );
};
export default HomeStack;
