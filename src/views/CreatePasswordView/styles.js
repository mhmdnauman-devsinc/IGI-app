import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
  },
  paddingBottom: {
    paddingBottom: vh * 4,
  },
  passwordImage: {
    height: vh * 20,
    width: vw * 40,
    marginTop: vh * 10,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  createPassword: {
    marginTop: vh,
    fontSize: vh * 3,
  },
  subHeading: {
    fontSize: vh * 1.6,
    color: COLORS.placeholderColor,
  },
  row: {
    flexDirection: 'row',
    marginTop: vh * 0.5,
  },
  pointsText: {
    fontSize: vh * 1.5,
    marginTop: 0,
    textAlign: 'left',
    marginLeft: vw * 2,
  },
  bulletView: {
    marginTop: vh * 0.5,
    height: vw * 1.2,
    width: vw * 1.2,
    backgroundColor: COLORS.black,
    borderRadius: (vw * 1.2) / 2,
  },
});
export default styles;
