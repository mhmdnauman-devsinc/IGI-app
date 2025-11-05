import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: vh * 3,
    paddingHorizontal: vw * 4,
  },
  subContainer: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  datePicker: {
    width: '47%',
  },
  applyButton: {
    width: '47%',
  },
  clearButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
  },
  clearText: {
    color: COLORS.black,
  },
});
export default styles;
