import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
    backgroundColor: COLORS.white,
  },
  imageStyle: {
    marginTop: vh * 3,
  },
});

export default styles;
