import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
  },
  curvedView: {
    width: '100%',
    flexGrow: 0,
    flexDirection: 'row',
  },
  singleItem: {
    borderWidth: 1,
    borderRadius: vw * 2,
    borderColor: COLORS.gray + '88',
    marginBottom: vh,
    marginRight: vw * 2,
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    alignItems: 'center',
    paddingVertical: vh * 1.2,
    paddingHorizontal: vw * 3,
  },
  singleTabText: {
    fontSize: vh * 1.3,
    lineHeight: vh * 2.5,
    color: COLORS.black,
  },
  paddingView: {
    paddingHorizontal: vw * 2,
    paddingVertical: vh,
  },
});
export default styles;
