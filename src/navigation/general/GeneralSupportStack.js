import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import GeneralSupport from '../../screens/general/Support';

const Stack = createStackNavigator();

const GeneralSupportStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="GeneralSupport" component={GeneralSupport} />
    </Stack.Navigator>
  );
};

export default GeneralSupportStack;


