import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import GeneralProfile from '../../screens/general/Profile';

const Stack = createStackNavigator();

const GeneralProfileStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="GeneralProfile" component={GeneralProfile} />
    </Stack.Navigator>
  );
};

export default GeneralProfileStack;


