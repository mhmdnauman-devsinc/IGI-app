import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
  },
  onlinePayment: {
    alignSelf: 'center',
    height: vh * 40,
    resizeMode: 'contain',
    width: vw * 60,
  },
  onlineText: {
    color: COLORS.black,
    fontSize: vh * 3,
  },
  description: {
    marginTop: vh,
    fontSize: vh * 1.7,
  },
  btn: {},
  borderedButton: {
    borderWidth: 1,
    borderColor: COLORS.buttonColor,
    backgroundColor: COLORS.white,
  },
  laterText: {
    color: COLORS.black,
  },
  paddingBottom: {
    paddingBottom: vh * 5,
  },
});

export default styles;
