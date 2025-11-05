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
  circled: {
    height: vw * 15,
    width: vw * 15,
    backgroundColor: COLORS.buttonColor,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: (vw * 15) / 2,
  },
  tickIcon: {
    width: '60%',
    tintColor: COLORS.white,
    height: '60%',
    resizeMode: 'contain',
  },
  sucessText: {
    fontSize: vh * 2.2,
  },
  btn: {
    height: vh * 6,
    width: '90%',
    alignSelf: 'center',
  },
  customMessage: {
    fontSize: vh * 1.5,
    marginTop: vh,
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
});

export default styles;
