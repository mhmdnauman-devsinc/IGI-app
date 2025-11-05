import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
    backgroundColor: COLORS.white,
  },
  heading: {
    textAlign: 'left',
    fontSize: vh * 1.8,
    marginTop: vh * 2,
  },
  bullet: {
    marginTop: vh,
    height: vw * 1.5,
    width: vw * 1.5,
    borderRadius: (vw * 1.5) / 2,
    backgroundColor: COLORS.pureBlack,
  },
  row: {
    flexDirection: 'row',
    marginTop: vh,
    width: '100%',
  },
  pointText: {
    fontSize: vh * 1.7,
    lineHeight: vh * 2.6,
    textAlign: 'left',
    width: '90%',
  },
});
export default styles;
