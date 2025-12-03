/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable no-undef */
/* eslint-disable react-hooks/rules-of-hooks */
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import {COLORS, vh, vw} from '../../utils';
import {icons, images} from '../../assets';
import {fonts} from '../../assets/fonts';
import {InterBold} from '../../components';

const getHeaderTitle = props => {
  if (props?.route?.name === 'GeneralHome') return '';
  return '';
};

const headerLeft = props => {
  if (props?.route?.name === 'GeneralHome') {
    return (
      <View style={styles.logoContainer}>
        <Image style={styles.inheritLogo} source={images.generalLogo} />
      </View>
    );
  }
  return null;
};

const headerRight = props => {
  const {unreadNotification} = useSelector(state => state.general);
  if (props?.route?.name === 'GeneralHome') {
    return (
      <View style={styles.rightContainer}>
        <TouchableOpacity
          onPress={() => {
          }}
          style={styles.iconTouch}>
          <Image style={styles.iconImage} source={icons.generalNotifications} />
          {unreadNotification > 0 && (
            <View style={styles.notificationCount}>
              <InterBold style={styles.countText} name={unreadNotification ?? 0} />
            </View>
          )}
        </TouchableOpacity>
      </View>
    );
  }
  return null;
};

const GeneralNavigationOptions = props => {
  return {
    headerShown: true,
    headerTitleStyle: styles.headerTitleStyle,
    headerTitleAlign: 'left',
    headerRight: () => headerRight(props),
    headerLeft: () => headerLeft(props),
    headerStyle: {
      elevation: 0,
      shadowOpacity: 0,
      borderBottomWidth: 1,
      borderColor: COLORS.lightCream,
      height: 70,
    },
    headerTitle: getHeaderTitle(props),
  };
};

export default GeneralNavigationOptions;

const styles = StyleSheet.create({
  headerTitleStyle: {
    marginLeft: vw * 2,
    textTransform: 'uppercase',
    fontSize: vh * 2,
    fontFamily: fonts.inter.bold,
  },
  logoContainer: {
    marginTop: vh * 2,
    marginLeft: vw * 4,
    resizeMode: 'contain',
    height: vh * 5,
    width: vw * 25,
  },
  inheritLogo: {
    height: '80%',
    width: '80%',
    resizeMode: 'contain',
  },
  rightContainer: {
    marginTop: vh * 2,
    marginRight: vw * 4,
  },
  iconTouch: {
    height: vh * 4,
    width: vw * 10,
  },
  iconImage: {
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
  },
  notificationCount: {
    height: vw * 5,
    width: vw * 5,
    borderRadius: (vw * 5) / 2,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: vh * 3,
    right: 0,
    borderWidth: 2,
    borderColor: COLORS.white,
    backgroundColor: COLORS.pinkButton,
  },
  countText: {
    fontSize: vh * 1.2,
    color: COLORS.white,
  },
});


