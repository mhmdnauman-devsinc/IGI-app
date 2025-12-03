import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import GeneralPolicies from '../../screens/general/Policies';

const Stack = createStackNavigator();

const GeneralPoliciesStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="GeneralPolicies" component={GeneralPolicies} />
    </Stack.Navigator>
  );
};

export default GeneralPoliciesStack;


