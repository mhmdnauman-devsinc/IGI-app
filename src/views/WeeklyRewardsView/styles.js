import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  paddingBottom: {
    paddingBottom: vh * 3,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  paddingView: {
    paddingHorizontal: vw * 4,
  },
  headingText: {
    fontSize: vw * 4.7,
    textAlign: 'left',
  },
  statusIcon: {
    width: vw * 30,
    height: vh * 6,
    resizeMode: 'contain',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  marginVertical: {
    marginVertical: vh,
  },
  topSpace: {
    marginTop: vh * 2,
  },
  infoText: {
    fontSize: vw * 3.5,
    textAlign: 'left',
    lineHeight: vh * 2.2,
  },
  infoIcon: {
    width: vw * 6,
    height: vh * 3,
    resizeMode: 'contain',
    marginRight: vh,
  },
  infoContainer: {
    backgroundColor: COLORS.note,
    borderRadius: vh,
    paddingVertical: vh,
    paddingHorizontal: vw * 4,
    marginVertical: vh * 2,
    borderWidth: 1.5,
    borderColor: COLORS.noteBorder,
  },
});

export default styles;
