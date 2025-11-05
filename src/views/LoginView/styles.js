import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
    paddingBottom: vh * 3,
  },
  paddingBottom: {
    paddingBottom: vh * 3,
  },
  login: {
    marginTop: vh * 5,
    height: vh * 12,
    resizeMode: 'contain',
    alignSelf: 'center',
    width: vw * 45,
  },
  heading: {
    marginTop: vh * 2,
    fontSize: vh * 3,
  },
  forgotText: {
    letterSpacing: vw * 0.3,
    fontSize: vh * 1.45,
    marginTop: vh,
    textDecorationLine: 'underline',
    color: COLORS.opacityBlack,
  },
  row: {
    marginTop: vh * 2,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  dontHave: {
    color: COLORS.loginBlack + '99',
    fontSize: vh * 1.6,
  },
  signup: {
    fontSize: vh * 1.6,
    color: COLORS.buttonColor,
  },
  biometricContainer: {
    height: vh * 5,
    width: vw * 17,
  },
  biomertricIcon: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
});

export default styles;
