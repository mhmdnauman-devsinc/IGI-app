import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
  },
  checkBoxView: {
    height: vh * 2,
    width: vw * 5,
    borderRadius: vw,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.buttonColor,
  },
  agreeText: {
    textAlign: 'left',
    marginLeft: vw * 2,
  },
  tickIcon: {
    width: '60%',
    height: '60%',
    resizeMode: 'contain',
    tintColor: COLORS.white,
  },
  button: {
    marginTop: vh * 10,
  },
});
export default styles;
