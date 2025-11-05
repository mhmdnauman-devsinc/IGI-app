/* eslint-disable react/no-unstable-nested-components */
import {
  createBottomTabNavigator,
  BottomTabBar,
} from '@react-navigation/bottom-tabs';
import React from 'react';
import HomeStack from './HomeStack';
import {StyleSheet, Image} from 'react-native';
import {vh, vw, COLORS} from '../utils';
import {icons} from '../assets';
import {fonts} from '../assets/fonts';
import ProfileStack from './ProfileStack';
import PolicyStack from './PolicyStack';
import ContactStack from './ContactStack';
import {useSelector} from 'react-redux';
import {SafeAreaView} from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

const Tabs = () => {
  const {selectedPolicyObject} = useSelector(state => state.general);

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: styles.tabBarStyle,
        headerShown: false,
        tabBarHideOnKeyboard: true,
      }}
      tabBar={props => (
        <SafeAreaView edges={['bottom']}>
          <BottomTabBar {...props} />
        </SafeAreaView>
      )}>
      <Tab.Screen
        name="HomeStack"
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({focused}) => (
            <Image
              style={[
                styles.tabBarIcon,
                focused && {tintColor: COLORS.buttonColor},
              ]}
              source={icons.home}
            />
          ),
          tabBarLabelStyle: styles.tabLabel,
        }}
      />
      <Tab.Screen
        name="ProfileStack"
        component={ProfileStack}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({focused}) => (
            <Image
              style={[
                styles.tabBarIcon,
                focused && {tintColor: COLORS.buttonColor},
              ]}
              source={icons.profile}
            />
          ),
          tabBarLabelStyle: styles.tabLabel,
        }}
      />
      <Tab.Screen
        name="PolicyStack"
        component={PolicyStack}
        options={{
          tabBarLabel:
            selectedPolicyObject?.company === 'Takaful'
              ? 'Membership'
              : 'Policy',
          tabBarIcon: ({focused}) => (
            <Image
              style={[
                styles.tabBarIcon,
                focused && {tintColor: COLORS.buttonColor},
              ]}
              source={icons.policy}
            />
          ),
          tabBarLabelStyle: styles.tabLabel,
        }}
      />
      <Tab.Screen
        name="ContactStack"
        component={ContactStack}
        options={{
          tabBarLabel: 'Contact',
          tabBarIcon: ({focused}) => (
            <Image
              style={[
                styles.tabBarIcon,
                focused && {tintColor: COLORS.buttonColor},
              ]}
              source={icons.contact}
            />
          ),
          tabBarLabelStyle: styles.tabLabel,
        }}
      />
    </Tab.Navigator>
  );
};

export default Tabs;

const styles = StyleSheet.create({
  tabBarStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    height: vh * 10,
  },
  tabBarIcon: {
    marginTop: vh * 3,
    height: vh * 3,
    width: vw * 15,
    resizeMode: 'contain',
  },
  tabLabel: {
    fontSize: vh * 1.2,
    color: COLORS.tabLabelColor,
    fontFamily: fonts.inter.semibold,
    marginTop: vh * 2,
  },
});
