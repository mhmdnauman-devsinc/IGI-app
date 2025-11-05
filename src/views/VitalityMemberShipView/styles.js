import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
  },
  flex: {
    flex: 1,
  },
  contentContainerStyle: {
    paddingBottom: vh * 2,
  },
  borderRaius: {
    borderRadius: vw * 4,
  },
  backgroundImage: {
    marginTop: vh,
    height: vh * 20,
    width: '100%',
  },
  heading: {
    color: COLORS.white,
    fontSize: vh * 2.2,
    textAlign: 'left',
    position: 'absolute',
    bottom: 0,
    left: vw * 4,
    bottom: vh * 2,
  },
  vitalityText: {
    marginTop: vh * 2,
    fontSize: vh * 2.2,
    color: COLORS.black,
  },
  subHeading: {
    marginVertical: vh * 0.5,
    color: COLORS.black,
    fontSize: vh * 1.5,
  },
});

export default styles;
