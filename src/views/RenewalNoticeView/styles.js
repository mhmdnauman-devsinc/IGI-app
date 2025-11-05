import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
    backgroundColor: COLORS.white,
  },
  subContainer: {
    flex: 1,
  },
  muiltiLineContainer: {
    height: vh * 10,
  },
});

export default styles;
