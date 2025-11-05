import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: vw * 4,
    backgroundColor: COLORS.white,
  },
  skipText: {
    fontSize: vh * 1.7,
    color: COLORS.gray,
    textAlign: 'left',
  },
  skipContainer: {
    width: '15%',
    alignSelf: 'flex-end',
    marginTop: vh * 5,
  },
  centerAligned: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  introImage: {
    resizeMode: 'contain',
    height: vh * 30,
    width: vw * 50,
    marginTop: vh * 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: vh * 4,
  },
  outlinedContainer: {
    height: vw * 4.5,
    borderWidth: 1,
    borderColor: COLORS.lightBlue,
    marginLeft: vw * 4.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (vw * 4.5) / 2,
    width: vw * 4.5,
  },
  centeredBox: {
    height: vw * 2.5,
    borderRadius: (vw * 2.5) / 2,
    backgroundColor: COLORS.lightBlue,
    width: vw * 2.5,
  },
  roundBox: {
    height: vw * 2.5,
    marginLeft: vw * 2.5,
    borderRadius: (vw * 2.5) / 2,
    backgroundColor: COLORS.darkGray,
    width: vw * 2.5,
  },
  headingText: {
    marginTop: vh,
    fontSize: vh * 4,
  },
  description: {
    lineHeight: vh * 2.3,
    fontSize: vh * 1.55,
    marginTop: vh * 3,
  },
});
export default styles;
