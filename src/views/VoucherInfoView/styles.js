import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: vh,
    paddingHorizontal: vw * 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  noData: {
    marginVertical: vh * 2,
  },

  filterIcon: {
    width: '15%',
    justifyContent: 'center',
    alignItems: 'center',
    height: vh * 7,
    borderRadius: vw * 2,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
  },
  paddingView: {
    paddingHorizontal: vw,
    paddingVertical: vh,
  },
  filterIconStyle: {
    height: '70%',
    width: '70%',
    tintColor: COLORS.inputBorder,
    resizeMode: 'contain',
  },
  totalSum: {
    textAlign: 'left',
    marginTop: vh,
    fontSize: vw * 3.5,
  },
  datePicker: {
    width: '47%',
    marginTop: 0,
  },
  resetButton: {
    width: '35%',
    height: vh * 4,
    alignSelf: 'flex-end',
  },
  iconContainer: {
    width: '25%',
  },
  pickerTextStyle: {
    width: '75%',
  },
});

export default styles;
