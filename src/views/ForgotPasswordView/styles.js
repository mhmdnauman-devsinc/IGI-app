import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
  },
  forgotPasswordImage: {
    height: vh * 25,
    resizeMode: 'contain',
    marginTop: vh * 10,
    width: vw * 40,
    alignSelf: 'center',
  },
  heading: {
    fontSize: vh * 3,
    marginTop: vh * 2,
  },
  description: {
    marginVertical: vh * 2,
    fontSize: vh * 1.6,
    color: COLORS.placeholderColor,
  },
  paddingBottom: {
    paddingBottom: vh * 3,
  },
});
export default styles;
