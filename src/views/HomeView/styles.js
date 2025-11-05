import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  homeHeader: {
    width: '100%',
  },
  spacingView: {
    paddingVertical: vh * 3,
    paddingHorizontal: vw * 6,
  },
  welcomeText: {
    textAlign: 'left',
    fontSize: vh * 3.2,
    color: COLORS.white,
  },
  detailsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
  },
  row: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  wrapedRow: {
    flexDirection: 'row',
    width: '100%',
    flexWrap: 'wrap',
  },
  fields: {
    width: '47%',
    textAlign: 'left',
    fontSize: vh * 1.3,
    marginTop: vh * 0.5,
    color: COLORS.white,
  },
  box: {
    marginTop: vh * 2,
    borderRadius: vw * 2,
    height: vh * 7,
    justifyContent: 'center',
    paddingHorizontal: vw * 2,
    width: '45%',
    backgroundColor: COLORS.seaBlue + '66',
  },
  simpleRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  boxIcons: {
    height: vh * 3,
    width: '20%',
    resizeMode: 'contain',
  },
  left: {
    marginLeft: vw * 2,
  },
  boxTextSmall: {
    fontSize: vh * 1.35,
    textAlign: 'left',
    color: COLORS.white,
  },
  marginTop: {
    marginTop: vh,
  },
  whiteText: {
    fontSize: vh * 1.35,
    color: COLORS.white,
  },
  singleBoxContainer: {
    height: vh * 16,
    width: vw * 33.3,
  },
  padding: {
    paddingVertical: vh * 2,
  },
  menuItem: {
    marginTop: vh,
    fontSize: vh * 1.4,
  },
  menuImage: {
    height: vh * 6.5,
    resizeMode: 'contain',
    width: '70%',
  },
  inheritContainer: {
    alignItems: 'center',
    paddingVertical: vh,
    paddingHorizontal: vw * 3,
    width: '100%',
    height: '100%',
  },
  vitalityText: {
    fontSize: vw * 6,
    color: COLORS.vitalityPrimary,
  },
  vitalityBenefits: {
    fontSize: vw * 6,
    color: COLORS.vitalitySecondary,
  },
  centerJustified: {
    justifyContent: 'center',
  },
  rotateIcon: {
    height: vh * 3.5,
    width: vw * 7,
    resizeMode: 'contain',
    marginRight: vh * 1.5,
  },
  icon: {
    height: vh * 5,
    width: vw * 12,
    resizeMode: 'contain',
    marginRight: vh,
  },
  badge: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 2,
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 0.5,
    borderColor: COLORS.goldBadge,
    borderWidth: 2,
  },
  badgeIcon: {
    height: vh * 2,
    width: vw * 5,
    resizeMode: 'contain',
    marginRight: vw,
  },
  infoRow: {
    marginVertical: vh * 0.8,
  },
  infoIcon: {
    height: vh * 3.5,
    width: vw * 7,
    marginRight: vw,
    resizeMode: 'contain',
  },
  detailsText: {
    fontSize: vh * 1.8,
    color: COLORS.white,
  },
  flipCard: {
    backfaceVisibility: 'hidden',
  },
  modalContent: {
    flex: 1,
    backgroundColor: COLORS.black + '55',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    borderRadius: vw * 4,
    overflow: 'hidden',
    width: '90%',
    height: '36%',
    backgroundColor: COLORS.white,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  closeView: {
    alignSelf: 'center',
    marginTop: vh * 1.5,
  },
  buttonView: {
    position: 'absolute',
    bottom: vh * 3,
    alignSelf: 'center',
  },
  textStyle: {
    color: COLORS.bannerButton,
    fontSize: vw * 3.7,
  },
  ctaButton: {
    height: vh * 4.5,
    width: vw * 64,
    paddingHorizontal: vw * 2,
    alignSelf: 'center',
    backgroundColor: COLORS.bannerButton,
    borderRadius: vh * 5,
  },
  buttonText: {
    width: vw * 62,
    textAlign: 'center',
  },
  centerAlign: {
    width: '100%',
    marginTop: vh,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swiperView: {
    bottom: vh,
  },
});

export default styles;
