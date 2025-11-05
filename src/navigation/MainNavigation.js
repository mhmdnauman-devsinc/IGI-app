import {createStackNavigator} from '@react-navigation/stack';

import AuthStack from './AuthStack';

const MainNavigation = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="AuthStack" component={AuthStack} />
    </Stack.Navigator>
  );
};
export default MainNavigation;
