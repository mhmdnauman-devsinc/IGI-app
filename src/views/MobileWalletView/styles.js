import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  paddingBottom: {
    paddingBottom: vh * 5,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundColor,
  },
  bannerImage: {
    width: '100%',
    resizeMode: 'stretch',
    height: vh * 30,
  },
  subHeadingText: {
    marginTop: vh * 0.5,
    fontSize: vw * 3.6,
  },
  headingText: {
    fontSize: vw * 4.5,
    textAlign: 'left',
  },
  benefit: {
    paddingHorizontal: vw * 4,
  },
  topSpace: {
    marginTop: vh * 2,
  },
  chartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: vw * 2,
  },
  chartText: {
    fontSize: vw * 5,
    textAlign: 'center',
  },
  simIcon: {
    width: vw * 16,
    height: vh * 3,
    resizeMode: 'contain',
  },
  stepsWrapper: {
    marginTop: vw * 5,
    paddingVertical: vw * 2,
  },

  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
    borderRadius: vw * 2,
    paddingVertical: vh * 1.5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 1,
    marginHorizontal: vh * 1.5,
    marginVertical: vw * 2,
  },

  iconCircle: {
    width: vw * 8,
    height: vh * 4,
    padding: vw * 4.5,
    borderRadius: vw * 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: vw * 3,
  },

  rewardIcon: {
    width: vw * 5,
    height: vh * 2.5,
    resizeMode: 'contain',
  },

  stepText: {
    fontSize: vw * 3.5,
    textAlign: 'left',
  },
  button: {
    backgroundColor: COLORS.btn2Color,
    borderRadius: 12,
    width: vw * 75,
    alignSelf: 'center',
    height: vh * 6,
    marginBottom: vh,
  },
  rewardRow: {
    marginTop: vh,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: vw,
  },
  border: {
    borderColor: COLORS.inputBorder,
    borderBottomWidth: 1,
    paddingBottom: vh,
  },
});

export default styles;
