import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: vh * 2,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
  },
  multilineInput: {
    height: vh * 10,
  },
  heading: {
    color: COLORS.black,
  },
});

export default styles;
