import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
    backgroundColor: COLORS.white,
  },
  detailsView: {
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 2,
    marginTop: vh * 2,
    borderRadius: vw * 2,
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
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: vh,
  },
  labelText: {
    fontSize: vh * 1.5,
    textAlign: 'left',
    width: '40%',
  },
  padding: {
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 2,
  },
  heading: {
    color: COLORS.headingColor,
    fontSize: vh * 2,
    marginTop: vh,
    textAlign: 'left',
  },
});

export default styles;
