import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
import {fonts} from '../../assets/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
  },
  flexView: {
    flex: 1,
  },
  heading: {
    fontSize: vh * 3,
    marginTop: vh * 10,
    textAlign: 'left',
  },
  subHeading: {
    fontSize: vh * 1.6,
    marginTop: vh,
    color: COLORS.placeholderColor,
    textAlign: 'left',
  },
  focusedInputStyle: {
    borderColor: COLORS.buttonColor,
  },
  otpContainer: {
    marginTop: vh * 4,
    width: '70%',
  },
  pinCodeContainer: {
    width: '22%',
    height: vh * 6,
    borderRadius: vw * 2,
  },
  pinCodeText: {
    fontFamily: fonts.inter.regular,
    color: COLORS.black,
  },
  row: {
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vh * 2,
  },
  resendCode: {
    marginLeft: vw,
    color: COLORS.red,
    fontSize: vh * 1.5,
    textDecorationLine: 'underline',
  },
  didntReceive: {
    fontSize: vh * 1.5,
    color: COLORS.opacityBlack,
  },
});
export default styles;
