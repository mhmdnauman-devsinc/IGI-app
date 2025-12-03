import React from 'react';
import {
  createBottomTabNavigator,
  BottomTabBar,
} from '@react-navigation/bottom-tabs';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Image, StyleSheet, View, TouchableOpacity, Text} from 'react-native';
import {useNavigationState} from '@react-navigation/native';
import GeneralHomeStack from './GeneralHomeStack';
import GeneralPoliciesStack from './GeneralPoliciesStack';
import GeneralClaimsStack from './GeneralClaimsStack';
import GeneralProfileStack from './GeneralProfileStack';
import GeneralSupportStack from './GeneralSupportStack';
import {COLORS, vh, vw} from '../../utils';
import {icons} from '../../assets';
import {fonts} from '../../assets/fonts';

const Tab = createBottomTabNavigator();

const GeneralTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.hiddenTabBar,
        tabBarShowLabel: false,
      }}
      tabBar={props => <GeneralTabBar {...props} />}>
      <Tab.Screen
        name="GeneralHomeStack"
        component={GeneralHomeStack}
        options={{tabBarLabel: 'Home'}}
      />
      <Tab.Screen
        name="GeneralPoliciesStack"
        component={GeneralPoliciesStack}
        options={{tabBarLabel: 'Policies'}}
      />
      <Tab.Screen
        name="GeneralClaimsStack"
        component={GeneralClaimsStack}
        options={{tabBarLabel: 'Claims'}}
      />
      <Tab.Screen
        name="GeneralSupportStack"
        component={GeneralSupportStack}
        options={{tabBarLabel: 'Support'}}
      />
      <Tab.Screen
        name="GeneralProfileStack"
        component={GeneralProfileStack}
        options={{tabBarLabel: 'Profile'}}
      />
    </Tab.Navigator>
  );
};

export default GeneralTabs;

const styles = StyleSheet.create({
  hiddenTabBar: {
    position: 'absolute',
    bottom: -100,
    height: 0,
  },
  pillContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: vw * 4,
    marginBottom: vh * 2,
    borderRadius: vw * 10,
    paddingVertical: vh * 1.2,
    paddingHorizontal: vw * 1.5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 6,
  },
  pillItem: {
    flex: 1,
    borderRadius: vw * 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    paddingVertical: vh * 1.4,
    paddingHorizontal: vw * 2,
  },
  pillIcon: {
    height: vh * 2.2,
    width: vh * 2.2,
    resizeMode: 'contain',
    marginRight: 0,
    marginBottom: vh * 0.6,
  },
  pillLabel: {
    fontSize: vh * 1.3,
    fontFamily: fonts.inter.semibold,
  },
});

const GeneralTabBar = ({state, descriptors, navigation}) => {
  const navigationState = useNavigationState(state => state);
  
  const isAutoInsuranceStackActive = () => {
    const homeStackState = navigationState?.routes?.find(route => route.name === 'GeneralHomeStack')?.state;
    return homeStackState?.routes?.some(route => route.name === 'AutoInsuranceStack');
  };

  if (isAutoInsuranceStackActive()) {
    return null;
  }

  const getIcon = routeName => {
    switch (routeName) {
      case 'GeneralHomeStack':
        return icons.generalHome;
      case 'GeneralPoliciesStack':
        return icons.generalPolicies;
      case 'GeneralClaimsStack':
        return icons.generalClaims;
      case 'GeneralSupportStack':
        return icons.generalSupport;
      case 'GeneralProfileStack':
        return icons.generalProfile;
      default:
        return icons.generalHome;
    }
  };

  const getLabel = (route, options) => {
    const label =
      options.tabBarLabel !== undefined
        ? options.tabBarLabel
        : options.title !== undefined
        ? options.title
        : route.name;
    if (label === 'GeneralHomeStack') return 'Home';
    if (label === 'GeneralPoliciesStack') return 'Policies';
    if (label === 'GeneralClaimsStack') return 'Claims';
    if (label === 'GeneralSupportStack') return 'Support';
    if (label === 'GeneralProfileStack') return 'Profile';
    return label;
  };

  return (
    <View style={styles.pillContainer}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const focused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };
        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            activeOpacity={0.9}
            style={[
              styles.pillItem,
              {backgroundColor: focused ? COLORS.buttonColor : 'transparent'},
            ]}>
            <Image
              source={getIcon(route.name)}
              style={[
                styles.pillIcon,
                {tintColor: focused ? COLORS.white : COLORS.tabLabelColor},
              ]}
            />
            <Text
              style={[
                styles.pillLabel,
                {color: focused ? COLORS.white : COLORS.tabLabelColor},
              ]}>
              {getLabel(route, options)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
