import {createStackNavigator} from '@react-navigation/stack';
import NavigationOptions from './NavigationOptions';
import Policies from '../screens/Policies';

const PolicyStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName="Policy"
      screenOptions={NavigationOptions}>
      <Stack.Screen name="Policy" component={Policies} />
    </Stack.Navigator>
  );
};
export default PolicyStack;
