import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import GeneralClaims from '../../screens/general/Claims';

const Stack = createStackNavigator();

const GeneralClaimsStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="GeneralClaims" component={GeneralClaims} />
    </Stack.Navigator>
  );
};

export default GeneralClaimsStack;


