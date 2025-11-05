import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
  },
  productDetails: {
    color: COLORS.pureBlack,
    fontSize: vh * 2.2,
    textAlign: 'left',
    marginBottom: vh * 2,
  },
  row: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    paddingVertical: vh,
    paddingHorizontal: vw * 4,
    alignItems: 'center',
    width: '100%',
  },
  label: {
    fontSize: vh * 1.4,
    textAlign: 'left',
    width: '55%',
  },
  value: {
    textAlign: 'left',
    width: '45%',
    fontSize: vh * 1.4,
  },
  seprator: {
    marginTop: vh * 4,
  },
  downloadIcon: {
    width: '5%',
    height: vh * 2,
    resizeMode: 'contain',
  },
});
export default styles;
