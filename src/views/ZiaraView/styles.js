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
  },
  topSpace: {
    marginTop: vh * 2,
  },
  whiteBg: {
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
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
    marginVertical: vh * 0.7,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    width: vw * 7,
    height: vh * 4,
    resizeMode: 'contain',
    marginRight: vh,
  },
  infoText: {
    fontSize: vw * 3.8,
    textAlign: 'left',
    width: '80%',
  },
  statusGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  statusCard: {
    alignItems: 'center',
    paddingVertical: vh * 2,
    width: '31%',
  },
  statusIcon: {
    width: vw * 10,
    height: vh * 5,
    resizeMode: 'contain',
    marginBottom: vw,
  },
  statusTitle: {
    fontSize: vw * 4,
    color: COLORS.grayish,
  },
  statusValue: {
    fontSize: vw * 5,
  },
  terms: {
    textDecorationLine: 'underline',
    paddingVertical: vh,
    fontSize: vw * 3.8,
    color: COLORS.termsLink,
  },
});

export default styles;
