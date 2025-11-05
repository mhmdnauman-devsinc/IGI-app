import {createStackNavigator} from '@react-navigation/stack';
import NavigationOptions from './NavigationOptions';
import ContactDetails from '../screens/ContactDetails';

const ContactStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName="ContactDetails"
      screenOptions={NavigationOptions}>
      <Stack.Screen name="ContactDetails" component={ContactDetails} />
    </Stack.Navigator>
  );
};
export default ContactStack;
