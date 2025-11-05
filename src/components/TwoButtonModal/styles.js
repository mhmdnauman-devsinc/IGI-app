import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black + '55',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    backgroundColor: COLORS.white,
    paddingVertical: vh * 3,
    paddingHorizontal: vw * 2,
    borderRadius: vw * 3,
    width: '85%',
  },
  sucessText: {
    fontSize: vh * 2.2,
  },
  btn: {
    height: vh * 6,
    width: '90%',
    alignSelf: 'center',
  },
  closeView: {
    height: vh * 3,
    marginLeft: vw * 2,
    width: vw * 10,
  },
  closeIcon: {
    width: '70%',
    height: '70%',
    resizeMode: 'contain',
  },
  dangerIcon: {
    tintColor: COLORS.buttonColor,
    resizeMode: 'contain',
    alignSelf: 'center',
    width: vw * 15,
    height: vh * 6,
  },
  row: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  centerAlign: {
    marginTop: vh * 1.5,
    fontSize: vh * 1.5,
  },
  btnContainer: {
    width: '38%',
  },
});

export default styles;
