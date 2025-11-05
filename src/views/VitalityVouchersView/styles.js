import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundColor,
  },
  paddingBottom: {
    paddingBottom: vh * 3,
  },
  bannerImage: {
    width: '100%',
    resizeMode: 'cover',
    height: vh * 30,
  },
  paddingContainer: {
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 3,
  },
  availableRewards: {
    textAlign: 'left',
    fontSize: vw * 4.5,
  },
  singleReward: {
    width: '100%',
    paddingVertical: vh * 2.5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: vw * 3,
    borderRadius: vw * 2,
    paddingTop: vh * 2.7,
  },
  rewardIcon: {
    height: vh * 3,
    width: vw * 7,
    resizeMode: 'contain',
  },
  rewardDiscount: {
    marginLeft: vw * 3,
    color: COLORS.white,
    fontSize: vw * 5,
  },
  text: {
    fontSize: vw * 3.7,
    color: COLORS.white,
    marginLeft: vw,
  },
  whiteBackground: {
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 2,
    marginTop: vh,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
    borderRadius: vw * 3,
    backgroundColor: COLORS.white,
  },
  link: {
    textDecorationLine: 'underline',
    paddingVertical: vh,
    fontSize: vw * 3.5,
    color: COLORS.grayish,
  },
  terms: {
    textDecorationLine: 'underline',
    paddingVertical: vh,
    fontSize: vw * 3.8,
    color: COLORS.termsLink,
  },
  simpleRow: {
    flexDirection: 'row',
  },
  topSpace: {
    paddingTop: vh * 1.5,
  },
  arrowIcon: {
    height: vh * 1.8,
    width: vw * 4,
    resizeMode: 'contain',
    marginLeft: vh,
  },
  rewardDetailBox: {
    backgroundColor: COLORS.white,
    padding: 12,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  comingBox: {
    backgroundColor: COLORS.white,
    borderRadius: vh * 1.5,
    padding: vw * 0.7,
    paddingHorizontal: vw * 1.5,
    top: vw * 1.8,
    right: vh * 1.2,
    position: 'absolute',
  },
  coming: {
    fontSize: vw * 2.4,
    color: COLORS.btn2Color,
  },
});

export default styles;
