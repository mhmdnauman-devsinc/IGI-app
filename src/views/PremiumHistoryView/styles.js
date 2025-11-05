import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
  },
  flexView: {
    flex: 1,
  },
  contentContainerStyle: {
    width: vw * 150,
    paddingBottom: vh * 2,
  },
  row: {
    flexWrap: 'wrap',
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
  },
  marginTop: {
    marginTop: vh * 4,
  },
  boxView: {
    height: vh * 9,
    marginTop: vh,
    paddingHorizontal: vw * 3,
    justifyContent: 'center',
    borderRadius: vw * 1.5,
    marginLeft: '2%',
    width: '48%',
  },
  label: {
    fontSize: vh * 1.4,
    textAlign: 'left',
  },
  value: {
    textAlign: 'left',
    marginTop: vh * 0.5,
    fontSize: vh * 1.8,
    color: COLORS.boxTextColor,
  },
  text: {
    textAlign: 'left',
    marginTop: vh * 0.5,
    fontSize: vh * 1.2,
  },
  listStyle: {
    marginTop: vh,
    flexGrow: 0,
    flexShrink: 1,
  },
  tableRow: {
    backgroundColor: COLORS.buttonColor,
    borderTopLeftRadius: vw * 3,
    borderTopRightRadius: vw * 3,
    width: '100%',
  },
  heading: {
    textAlign: 'left',
    marginVertical: vh * 2,
    fontSize: vh * 2,
  },
  paddingBottom: {
    paddingBottom: vh * 2,
  },
  borderedView: {
    width: '100%',
    marginTop: vh * 2,
    paddingVertical: vh * 2,
    borderWidth: 2,
    borderStyle: 'dashed',
    backgroundColor: COLORS.dashedBackgroundColor,
    borderColor: COLORS.dashedBorderColor,
    paddingHorizontal: vw * 3,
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
});

export default styles;
