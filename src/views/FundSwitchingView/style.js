import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
  },
  inputFeildsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  simpleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  borderedView: {
    width: '100%',
    paddingHorizontal: vw * 3,
    paddingVertical: vh,
    borderWidth: 2,
    borderStyle: 'dashed',
    backgroundColor: COLORS.borderColorLight,
    borderColor: COLORS.activeDark,
  },
  disclaimerHeading: {
    textAlign: 'left',
    color: COLORS.dashedBorderTextColor,
    fontSize: vh * 1.8,
  },
  disclaimerText: {
    marginTop: vh,
    color: COLORS.dashedBorderTextColor,
    fontSize: vh * 1.5,
    lineHeight: vh * 2.2,
    textAlign: 'left',
  },
  singleBoxRow: {
    flexDirection: 'row',
  },
  inputContainer: {
    width: '45%',
  },
  editButton: {
    width: '30%',
    marginTop: 0,
    height: vh * 4.5,
  },
  deleteButton: {
    width: '30%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.red,
    marginLeft: vw * 3,
    height: vh * 4.5,
    marginTop: 0,
  },
  noDataIcon: {
    marginTop: vh * 2,
  },
  plusIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vh,
  },
  addIconStyle: {
    height: vh * 2.5,
    width: vw * 10,
    tintColor: COLORS.buttonColor,
    resizeMode: 'contain',
  },
  addMoreText: {
    color: COLORS.buttonColor,
    fontSize: vw * 3,
  },
  percentageSelected: {
    height: vh * 0.8,
    width: '100%',
    backgroundColor: COLORS.gray + '33',
    marginBottom: vh * 2,
    borderRadius: vw * 4,
  },
  selectedPercentage: {
    height: vh * 0.8,
    backgroundColor: COLORS.green,
  },
  percentage: {
    fontSize: vw * 3.5,
    marginVertical: vh,
    textAlign: 'right',
  },
  closeView: {
    height: vh * 10,
    width: vw * 5,
    justifyContent: 'center',
    top: vh * 1.5,
    alignItems: 'center',
  },
  close: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
  boxView: {
    width: '100%',
    borderRadius: vw,
    paddingVertical: vh,
    paddingHorizontal: vw * 3,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: vh * 2,
    backgroundColor: COLORS.red + '22',
  },
  infoIcon: {
    width: vw * 7,
    height: vh * 4,
    tintColor: COLORS.red,
    resizeMode: 'contain',
  },
  totalPercentage: {
    marginLeft: vw * 3,
    fontSize: vw * 3.5,
  },
});

export default styles;
