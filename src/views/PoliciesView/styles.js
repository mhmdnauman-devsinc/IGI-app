import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
  },
  borderRadius: {
    borderRadius: vw * 3,
  },
  policyBackground: {
    marginTop: vh * 2,
    width: '100%',
    borderRadius: vw * 2,
  },
  policyContentContainer: {
    width: '100%',
    paddingLeft: vw * 3,
    paddingVertical: vh * 2,
  },
  row: {
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
  },
  policyName: {
    textAlign: 'left',
    width: '75%',
    color: COLORS.white,
    fontSize: vh * 2.2,
  },
  whiteBackground: {
    width: '25%',
    borderTopLeftRadius: vw * 3,
    borderBottomLeftRadius: vw * 3,
    height: vh * 5.5,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  igiLogo: {
    width: '70%',
    height: '70%',
    resizeMode: 'contain',
  },
  heading: {
    textAlign: 'left',
    color: COLORS.white,
  },
  value: {
    textAlign: 'left',
    fontSize: vh * 1.6,
    color: COLORS.white,
  },
  spaceBetweenRow: {
    marginTop: vh * 2,
    width: '100%',
    flexDirection: 'row',
  },
  distributedWidth: {
    width: '34%',
  },
});
export default styles;
