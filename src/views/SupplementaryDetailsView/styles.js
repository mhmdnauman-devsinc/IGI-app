import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
  },
  detailContainer: {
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
    marginTop: vh,
  },
  labelText: {
    fontSize: vh * 1.5,
    textAlign: 'left',
    width: '40%',
  },
  valueText: {
    width: '60%',
  },
  contentContainerStyle: {
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 2,
  },
  borderedLine: {
    marginTop: vh * 2,
    borderWidth: 1,
    borderColor: COLORS.lineColor,
  },
  headingText: {
    fontWeight: 'bold',
    fontSize: vh * 2,
    textAlign: 'left',
    marginBottom: vh,
  },
});
export default styles;
