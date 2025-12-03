import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import AutoInsurance from '../../screens/general/AutoInsurance';
import AutoInsuranceIntro from '../../screens/general/AutoInsuranceIntro';
import VehicleDetails from '../../screens/general/VehicleDetails';
import InsurancePlans from '../../screens/general/InsurancePlans';
import DocumentUpload from '../../screens/general/DocumentUpload';
import SurveyAppointment from '../../screens/general/SurveyAppointment';
import CoverNoteSuccess from '../../screens/general/CoverNoteSuccess';

const Stack = createStackNavigator();

const AutoInsuranceStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="AutoInsurance" component={AutoInsurance} />
      <Stack.Screen name="InsurancePlans" component={InsurancePlans} />
      <Stack.Screen name="AutoInsuranceIntro" component={AutoInsuranceIntro} />
      <Stack.Screen name="VehicleDetails" component={VehicleDetails} />
      <Stack.Screen name="DocumentUpload" component={DocumentUpload} />
      <Stack.Screen name="SurveyAppointment" component={SurveyAppointment} />
      <Stack.Screen name="CoverNoteSuccess" component={CoverNoteSuccess} />
    </Stack.Navigator>
  );
};

export default AutoInsuranceStack;
