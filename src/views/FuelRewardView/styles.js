import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  paddingBottom: {
    paddingBottom: vh * 3.5,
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
  subHeadingText: {
    fontSize: vw * 3,
  },
  pinkHeadingText: {
    fontSize: vw * 4,
    color: COLORS.btn2Color,
  },
  blueHeadingText: {
    fontSize: vw * 4,
    color: COLORS.lightBlue,
  },
  topSpace: {
    marginTop: vh * 1.5,
  },
  border: {
    borderColor: COLORS.inputBorder,
    borderBottomWidth: 1,
    paddingBottom: vh,
  },
  mainHeadingText: {
    fontSize: vw * 4.5,
    textAlign: 'left',
  },
  partnerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    paddingVertical: vw,
  },
  padding: {
    paddingHorizontal: vw * 3,
  },
  partnerCard: {
    backgroundColor: COLORS.white,
    borderRadius: vh,
    paddingHorizontal: vw * 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
  },
  partnerLogo: {
    width: vw * 24,
    height: vh * 13,
    resizeMode: 'contain',
  },
  center: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconLogo: {
    width: vw * 24,
    height: vh * 4,
    resizeMode: 'contain',
  },

  stepItem: {
    width: '34%',
    alignItems: 'center',
  },
  stepIconLarge: {
    width: vw * 10,
    height: vh * 5,
    resizeMode: 'contain',
    marginBottom: vh,
  },
  stepText: {
    fontSize: vw * 2.7,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: vh,
  },
  arrowIcon: {
    width: vw * 30,
    resizeMode: 'contain',
  },
  terms: {
    textDecorationLine: 'underline',
    paddingVertical: vh,
    fontSize: vw * 3.8,
    color: COLORS.termsLink,
  },
});

export default styles;
