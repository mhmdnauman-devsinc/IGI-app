import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
    backgroundColor: COLORS.white,
  },
  heading: {
    color: COLORS.pureBlack,
    textAlign: 'left',
    fontSize: vh * 2.4,
  },
  subHeading: {
    color: COLORS.grayish,
    marginTop: vh * 2,
    fontSize: vh * 1.5,
    textAlign: 'left',
  },
  faq: {
    textAlign: 'left',
    fontSize: vh * 1.7,
    marginTop: vh * 2,
  },
  paddingHorizontal: {
    paddingHorizontal: vw * 4,
  },
  shadowView: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginTop: vh,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 2,
    paddingVertical: vh,
  },
  questionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  plusContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: vh * 3,
    width: vw * 7,
  },
  questionText: {
    color: COLORS.pureBlack,
    fontSize: vh * 1.5,
    width: '85%',
    textAlign: 'left',
  },
  plusIcon: {
    width: '50%',
    tintColor: COLORS.faqArrowColor,
    height: '50%',
    resizeMode: 'contain',
  },
  answerText: {
    color: COLORS.grayish,
    marginTop: vh,
    fontSize: vh * 1.5,
    marginBottom: vh * 2,
    textAlign: 'left',
  },
  padding: {
    paddingHorizontal: vw,
    paddingBottom: vh * 2,
  },
});
export default styles;
