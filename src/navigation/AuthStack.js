import {createStackNavigator} from '@react-navigation/stack';
import Login from '../screens/Login';
import Signup from '../screens/Signup';
import Intro from '../screens/Intro';
import ForgotPassword from '../screens/ForgotPassword';
import OTPVerification from '../screens/OtpVerification';
import CreatePassword from '../screens/CreatePassword';
import {useSelector} from 'react-redux';
import PurchasePolicy from '../screens/PurchasePolicy';
import NavigationOptions from './NavigationOptions';
import Splash from '../screens/Splash';

const AuthStack = () => {
  const Stack = createStackNavigator();
  const {showSplash} = useSelector(state => state.auth);
  return (
    <Stack.Navigator
      initialRouteName={showSplash ? 'Splash' : 'Login'}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Intro" component={Intro} />
      <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="OtpVerification" component={OTPVerification} />
      <Stack.Screen name="CreatePassword" component={CreatePassword} />
      <Stack.Screen
        options={NavigationOptions}
        name="PurchasePolicy"
        component={PurchasePolicy}
      />
    </Stack.Navigator>
  );
};
export default AuthStack;
