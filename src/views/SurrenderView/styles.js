import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
  },
  copyView: {
    flexDirection: 'row',
    width: '100%',
    marginTop: vh * 2,
    height: vh * 6,
    paddingLeft: vw * 2,
    alignItems: 'center',
    borderRadius: vw * 2,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
  },
  copyText: {
    width: '85%',
    color: COLORS.placeholderColor,
    textAlign: 'left',
  },
  thumbnailContainer: {
    width: '15%',
    borderTopEndRadius: vw * 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomEndRadius: vw * 2,
    height: '100%',
    backgroundColor: COLORS.buttonColor,
  },
  thumbnaiIcon: {
    height: '35%',
    width: '35%',
    resizeMode: 'contain',
  },
  label: {
    fontSize: vh * 1.4,
    textAlign: 'left',
    marginTop: vh * 2,
  },
  detailsHeading: {
    color: COLORS.headingColor,
    marginTop: vh * 2,
    fontSize: vh * 2,
    textAlign: 'left',
  },
  row: {
    flexDirection: 'row',
    width: '100%',
  },
  checkBoxView: {
    height: vh * 2,
    width: vw * 5,
    borderRadius: vw,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.buttonColor,
  },
  agreeText: {
    width: '90%',
    textAlign: 'left',
    marginLeft: vw * 2,
  },
  tickIcon: {
    width: '60%',
    height: '60%',
    resizeMode: 'contain',
    tintColor: COLORS.white,
  },
  attachedImage: {
    marginTop: vh * 2,
    height: vh * 5,
    borderRadius: vw * 2,
    resizeMode: 'contain',
    width: vw * 10,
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
