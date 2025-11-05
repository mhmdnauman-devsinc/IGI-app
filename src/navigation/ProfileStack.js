import {createStackNavigator} from '@react-navigation/stack';
import Profile from '../screens/Profile';
import NavigationOptions from './NavigationOptions';

const ProfileStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName="Profile"
      screenOptions={NavigationOptions}>
      <Stack.Screen name="Profile" component={Profile} />
    </Stack.Navigator>
  );
};
export default ProfileStack;
