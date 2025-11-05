import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
  },
  wrapper: {
    paddingVertical: vh,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 3,
    borderRadius: vw * 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingVertical: vh * 0.5,
  },
  centeredView: {
    height: vw * 13,
    width: vw * 13,
    borderRadius: (vw * 13) / 2,
    marginTop: vh,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.settingsIconColor + '11',
  },
  icon: {
    tintColor: COLORS.buttonColor,
    width: '50%',
    height: '50%',
    resizeMode: 'contain',
  },
  leftView: {
    width: '70%',
  },
  name: {
    fontSize: vh * 1.6,
    textAlign: 'left',
    marginLeft: vw * 2,
  },
  description: {
    color: COLORS.settingTextColor,
    textAlign: 'left',
    fontSize: vh * 1.4,
    marginTop: vh * 0.5,
    marginLeft: vw * 2,
  },
  arrowRight: {
    marginTop: vh,
    width: '10%',
    height: vh * 2,
    resizeMode: 'contain',
  },
});
export default styles;
