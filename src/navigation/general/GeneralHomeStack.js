import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import GeneralHome from '../../screens/general/Home';
import AutoInsuranceStack from './AutoInsuranceStack';
import GeneralSupport from '../../screens/general/Support';
import NetworkHospitals from '../../screens/general/NetworkHospitals';
import InviteFriend from '../../screens/general/InviteFriend';
import GeneralNavigationOptions from './GeneralNavigationOptions';

const Stack = createStackNavigator();

const GeneralHomeStack = () => {
  return (
    <Stack.Navigator screenOptions={GeneralNavigationOptions}>
      <Stack.Screen name="GeneralHome" component={GeneralHome} />
      <Stack.Screen
        name="AutoInsuranceStack"
        component={AutoInsuranceStack}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="GeneralSupport"
        component={GeneralSupport}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="NetworkHospitals"
        component={NetworkHospitals}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="InviteFriend"
        component={InviteFriend}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export default GeneralHomeStack;
