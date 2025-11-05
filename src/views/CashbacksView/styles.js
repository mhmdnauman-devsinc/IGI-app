import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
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
  },
  offeredCashbackView: {
    width: '90%',
    alignSelf: 'center',
    paddingVertical: vh * 1.5,
    paddingHorizontal: vw * 3,
    backgroundColor: COLORS.white,
    borderRadius: vw * 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  statusView: {
    backgroundColor: COLORS.activeColor,
    justifyContent: 'center',
    width: vw * 20,
    height: vh * 3,
    borderRadius: vw * 5,
  },
  paddingBottom: {
    paddingBottom: vh * 3,
  },
  activeText: {
    color: COLORS.white,
    fontSize: vw * 3.5,
  },
  offeredCashbackText: {
    textAlign: 'left',
    marginTop: vh * 1.2,
    fontSize: vw * 4.5,
  },
  durationText: {
    textAlign: 'left',
    fontSize: vw * 3.5,
    marginVertical: vh * 0.2,
  },
  totalCashbackView: {
    marginTop: vh * 4,
    paddingHorizontal: vw * 4,
    width: '100%',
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
  justifyContent: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  totalCashbackEearnedText: {
    fontSize: vw * 3.5,
  },
  arrowDownContainer: {
    height: vh * 3,
    width: vw * 10,
  },
  dropDownArrow: {
    width: '70%',
    height: '70%',
    resizeMode: 'contain',
  },
  earnedAmount: {
    textAlign: 'left',
    fontSize: vh * 3.5,
  },
  headings: {
    textAlign: 'left',
    fontSize: vw * 4,
    marginBottom: vh * 2,
    margin: vw * 4,
  },
  earnedBenefitView: {
    paddingHorizontal: vw * 6,
    width: '100%',
    borderRadius: vw * 2,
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
  spaceBetweenRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  earnedHeading: {
    fontSize: vw * 4,
  },
  earnedLabels: {
    fontSize: vw * 3.2,
    marginTop: vh * 1.5,
  },
  subHeadings: {
    fontSize: vw * 5.5,
    marginLeft: vw * 4,
    textAlign: 'left',
  },
  simpleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  watch: {
    width: vw * 30,
    height: vh * 15,
    marginTop: vh * 2,
    resizeMode: 'contain',
  },
  deviceName: {
    fontSize: vh * 2.5,
  },
  trackActivity: {
    textAlign: 'left',
    fontSize: vw * 3.3,
  },
  progressContainer: {
    paddingHorizontal: vw * 3,
    marginVertical: vh * 1.5,
    borderRadius: vw * 2,
    width: '90%',
    paddingVertical: vh * 2,
    alignSelf: 'center',
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  rangeText: {
    textAlign: 'left',
    fontSize: vw * 4.5,
  },
  percentageText: {
    color: COLORS.btn2Color,
    fontSize: vw * 5,
  },
  progressColor: {
    marginTop: vh,
    width: '100%',
    height: vh * 0.5,
    backgroundColor: COLORS.gray + '44',
  },
  coveredView: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.btn2Color,
  },
  earnMonthlyText: {
    textAlign: 'left',
    fontSize: vw * 3.3,
    marginTop: vh * 0.5,
  },
  horizontlPadding: {
    paddingHorizontal: vw * 4,
    paddingTop: vh * 2,
  },
  purchaseDevice: {
    width: vw * 23,
    height: vh * 7,
    resizeMode: 'contain',
  },
  borderView: {
    borderTopWidth: 1,
    paddingVertical: vh,
    justifyContent: 'center',
    borderColor: COLORS.gray + '55',
    borderBottomWidth: 1,
  },
  operator: {
    fontSize: vh * 3,
    bottom: vh,
    marginHorizontal: vw * 2,
  },
  pointsText: {
    textAlign: 'left',
    fontSize: vw * 3.3,
  },
  smallIcon: {
    width: vw * 5.5,
    height: vh * 3,
    resizeMode: 'contain',
    marginRight: vh,
  },
  terms: {
    textDecorationLine: 'underline',
    paddingVertical: vh,
    fontSize: vw * 3.8,
    color: COLORS.termsLink,
  },
});
export default styles;
