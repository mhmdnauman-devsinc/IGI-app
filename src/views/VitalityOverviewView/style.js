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
    paddingHorizontal: vw * 4,
  },
  infoText: {
    textAlign: 'left',
    fontSize: vw * 3.5,
    lineHeight: vh * 2.5,
  },

  headingText: {
    color: COLORS.lightBlue,
    fontSize: vw * 8.5,
    textAlign: 'left',
  },
  headingTextRed: {
    color: COLORS.red,
    fontSize: vw * 8.5,
    textAlign: 'left',
  },
  detailText: {
    textAlign: 'left',
    fontSize: vw * 4,
    marginTop: vh * 0.6,
  },
  policyDetailsContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 2,
    paddingVertical: vh,

    borderRadius: vw * 1.5,
    borderWidth: vw * 0.4,
    borderColor: COLORS.borderColorLight,

    marginTop: vh * 2,
    gap: vh * 1.5,
  },
  PolicyHeading: {
    textAlign: 'left',
    fontSize: vw * 5,
  },
  policyDetailCard: {
    flexDirection: 'row',
    borderWidth: vw * 0.4,
    borderColor: COLORS.borderColorLight,
    borderRadius: vw * 3,
    justifyContent: 'space-between',
    paddingHorizontal: vw * 3,
    paddingVertical: vh,
  },
  policyDetailCardTextRight: {
    textAlign: 'right',
  },
  left: {
    width: '50%',
    gap: vh,
  },
  right: {
    width: '50%',
    gap: vh,
  },
  policyDetailCardText: {
    textAlign: 'left',
  },
  policyCard: {
    flexDirection: 'row',
  },
  statusYearText: {
    textAlign: 'left',
    fontSize: vw * 5,
    marginTop: vh * 2,
  },
  voucherRewards: {
    textAlign: 'left',
    fontSize: vw * 5,
  },
  statusYearCard: {
    paddingVertical: vh,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: vw * 2,
  },
  benefitCriteria: {
    textAlign: 'left',
    marginVertical: vh * 2,
    fontSize: vw * 4.5,
  },
  financialStatus: {
    textAlign: 'left',
    fontSize: vw * 5,
    marginTop: vh * 2,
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
    elevation: 1,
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

  statusContainer: {
    alignItems: 'center',
    paddingTop: vh * 3,
  },
  mainBadge: {
    width: vw * 18,
    height: vh * 8,
    marginTop: vh * 2,
    resizeMode: 'contain',
  },
  gradientBar: {
    height: vh,
    borderRadius: vw,
    overflow: 'hidden',
    width: '100%',
    backgroundColor: COLORS.successLight,
  },
  progressBar: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
  },
  dividerLine: {
    position: 'absolute',
    width: vw * 0.6,
    height: '100%',
    backgroundColor: COLORS.white,
    left: '25%',
    zIndex: 2,
  },
  statusCardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: vw,
  },
  statusCard: {
    alignItems: 'flex-start',
  },
  statusBadge: {
    width: vw * 8,
    height: vh * 4,
    resizeMode: 'contain',
  },
  statusPoints: {
    fontSize: vw * 2.7,
    marginBottom: vh,
  },
  checkIcon: {
    position: 'absolute',
    bottom: vw,
    right: vw,
    width: vw * 4,
    height: vh * 2,
    resizeMode: 'contain',
    zIndex: 1,
  },
  statusBadgeA: {
    width: vw * 11,
    height: vh * 5,
    resizeMode: 'contain',
  },
  simpleRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  smallIcon: {
    width: vw * 4.4,
    height: vh * 2.2,
    resizeMode: 'contain',
    marginLeft: vh,
  },
  terms: {
    textDecorationLine: 'underline',
    paddingVertical: vh,
    fontSize: vw * 3.8,
    color: COLORS.termsLink,
  },
  totalEarnedText: {
    textAlign: 'left',
    fontSize: vw * 3.5,
    marginTop: vh * 2,
  },
});

export default styles;
