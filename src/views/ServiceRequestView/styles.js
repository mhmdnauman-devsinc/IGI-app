import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
import {fonts} from '../../assets/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: vh * 2,
    backgroundColor: COLORS.white,
  },
  inputContainer: {
    flexDirection: 'row',
    marginVertical: vh * 1.5,
    width: '100%',
    height: vh * 7,
    borderWidth: 1,
    borderRadius: vw * 2,
    paddingHorizontal: vw * 2,
    borderColor: COLORS.inputBorder,
  },
  spacedContainer: {
    flex: 0.95,
  },
  contentContainerStyle: {
    paddingHorizontal: vw * 4,
    paddingBottom: vh * 3,
  },
  inputContainer: {
    height: vh * 10,
  },
  marginTop: {
    marginTop: vh * 3,
  },
  copyText: {
    fontSize: vh * 1.4,
    width: '85%',
    color: COLORS.placeholderColor,
    marginLeft: vw * 2,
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
  copyView: {
    flexDirection: 'row',
    width: '98%',
    marginTop: vh * 2,
    height: vh * 7,
    alignItems: 'center',
    borderRadius: vw * 2,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
  },
  label: {
    fontSize: vh * 1.4,
    textAlign: 'left',
    marginTop: vh * 2,
  },
  heading: {
    textAlign: 'left',
    fontSize: vh * 2,
    textTransform: 'uppercase',
    marginTop: vh * 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  centeredAlign: {
    alignSelf: 'center',
  },
  terms: {
    textTransform: 'uppercase',
    textAlign: 'left',
  },
  click: {
    color: COLORS.peach,
    marginLeft: vw,
    textDecorationLine: 'underline',
    textTransform: 'uppercase',
    textAlign: 'left',
  },
  button: {
    width: '95%',
    alignSelf: 'center',
  },
  projectionType: {
    fontSize: vh * 2,
    textAlign: 'left',
    marginTop: vh * 2,
  },
  smallMargin: {
    marginTop: vh * 1.5,
  },
  textStyle: {
    fontSize: vh * 1.5,
  },
  multiInputContainer: {
    height: vh * 10,
  },
  noteText: {
    textAlign: 'left',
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
  textInput: {
    width: '85%',
    height: '100%',
    fontSize: vh * 1.55,
    color: COLORS.black,
    fontFamily: fonts.inter.regular,
  },
  attachedImage: {
    marginTop: vh * 2,
    height: vh * 5,
    borderRadius: vw * 2,
    resizeMode: 'contain',
    width: vw * 10,
  },
  termsAndCondition: {
    letterSpacing: vh * 0.05,
    color: COLORS.pureBlack,
    textTransform: 'uppercase',
    fontSize: vh * 1.6,
  },
  labelHeading: {
    color: COLORS.lightBlue,
    textAlign: 'left',
    textTransform: 'uppercase',
    fontSize: vw * 5,
    marginVertical: vh,
  },
  fieldButton: {
    width: '50%',
    height: vh * 5,
    marginTop: vh,
  },
  checkBoxContainer: {
    marginTop: vh,
  },
});

export default styles;
