import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  paddingBottom: {
    paddingBottom: vh * 3,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundColor,
  },
  bannerImage: {
    width: '100%',
    resizeMode: 'cover',
    height: vh * 30,
  },
  paddingView: {
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 3,
  },
  headingText: {
    fontSize: vw * 4.5,
    textAlign: 'left',
  },
  subHeadingText: {
    textAlign: 'left',
    marginTop: vh * 0.5,
    fontSize: vw * 3.6,
    color: COLORS.grayish,
  },
  topSpace: {
    marginTop: vh * 2,
  },
  infoIcon: {
    width: vw * 7,
    height: vh * 4,
    resizeMode: 'contain',
    marginRight: vh,
  },
  simpleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: vw * 3.8,
    textAlign: 'left',
  },
  verticalPadding: {
    paddingVertical: vh,
  },
  terms: {
    textDecorationLine: 'underline',
    paddingVertical: vh,
    fontSize: vw * 3.8,
    color: COLORS.termsLink,
  },
});

export default styles;
