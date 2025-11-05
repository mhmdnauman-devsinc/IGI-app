import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
  },
  signupText: {
    fontSize: vh * 3.5,
  },
  signupImage: {
    height: vh * 17,
    marginTop: vh * 10,
    alignSelf: 'center',
    width: vw * 28,
    resizeMode: 'contain',
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    marginVertical: vh * 2,

    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    color: COLORS.opacityBlack,
    marginTop: vh * 4,
    fontSize: vh * 1.5,
  },
});

export default styles;
