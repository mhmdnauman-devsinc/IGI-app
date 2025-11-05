import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundColor,
  },
  valuePicker: {
    backgroundColor: COLORS.white,
  },
  planContainer: {
    width: '100%',
    marginTop: vh * 2,
    borderRadius: vw * 2,
    paddingHorizontal: vw * 4,
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  simpleRow: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  rangeText: {
    textAlign: 'left',
    fontSize: vw * 4.5,
  },
  text: {
    textAlign: 'left',
    marginVertical: vh * 0.5,
    fontSize: vw * 4,
  },
  rangeLines: {
    fontSize: vw * 3.5,
    color: COLORS.grayish,
    textAlign: 'left',
  },
  purchaseDevice: {
    width: vw * 4.5,
    height: vh * 2.5,
    resizeMode: 'contain',
    marginRight: vw * 2,
  },
  padding: {
    paddingVertical: vh,
    paddingHorizontal: vw,
  },
  topSpace: {
    marginTop: vh,
  },
  compHeading: {
    fontSize: vw * 5.5,
    textAlign: 'left',
  },
  button: {
    width: '48%',
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: vw,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 2,
    paddingVertical: vh * 1.5,
  },
  btnText: {
    textAlign: 'left',
    color: COLORS.black,
    fontSize: vw * 3.5,
  },
  btn2: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
  },
  btnRow: {
    justifyContent: 'space-between',
    marginTop: vw * 1.5,
  },
  salaryText: {
    fontSize: vw * 3.7,
    color: COLORS.grayish,
    textAlign: 'left',
    paddingTop: vh * 1.5,
  },
  inputWrapper: {
    height: vh * 6,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: vw,
    overflow: 'hidden',
    marginTop: vw,
  },
  leftLabel: {
    paddingHorizontal: vw * 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    borderRightWidth: 1,
    borderColor: COLORS.inputBorder,
  },
  inputField: {
    paddingHorizontal: vw * 3,
    fontSize: vw * 3.7,
  },
  personalInfo: {
    fontSize: vw * 4,
    textAlign: 'left',
    marginBottom: vh,
  },
  paddingButton: {
    paddingTop: vh * 2,
    paddingBottom: vh * 6,
  },
  backBtn: {
    backgroundColor: COLORS.inputBorder,
  },
  border: {
    borderColor: COLORS.inputBorder,
    borderBottomWidth: 1,
    paddingBottom: vh * 1.5,
    marginBottom: vh * 1.5,
    marginTop: vh,
  },
  value: {
    fontSize: vw * 3.5,
    textAlign: 'right',
    paddingTop: vh,
    width: '60%',
  },
  InfoLabel: {
    fontSize: vw * 3.5,
    textAlign: 'left',
    paddingTop: vh,
  },
  spaeBetween: {
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  subContainer: {
    width: '100%',
    paddingHorizontal: vw * 3,
  },
  inputContainer: {
    height: vh * 12,
  },
});
export default styles;
