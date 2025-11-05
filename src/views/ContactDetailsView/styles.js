import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
  },
  heading: {
    textAlign: 'left',
    fontSize: vh * 1.6,
  },
  curvedView: {
    borderRadius: vw * 2,
    marginTop: vh * 2,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 3,
    backgroundColor: COLORS.white,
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
  },
  rightText: {
    fontSize: vh * 1.5,
    width: '85%',
    textAlign: 'left',
  },
  marginTop: {
    marginTop: vh * 2,
  },
  leftText: {
    fontSize: vh * 1.5,
    textAlign: 'left',
  },
  contentContainerStyle: {
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
  },
});
export default styles;
