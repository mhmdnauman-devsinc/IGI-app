import {StyleSheet} from 'react-native';
import {vw, vh, COLORS} from '../../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContainer: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: vw * 6,
    paddingTop: vh * 25,
    zIndex: 1,
  },
  title: {
    fontSize: vh * 3,
    color: COLORS.pink,
    textAlign: 'left',
    marginBottom: vh * 1,
  },
  subtitle: {
    fontSize: vh * 1.6,
    color: COLORS.black,
    textAlign: 'left',
    marginBottom: vh * 4,
  },
  formContainer: {
    marginTop: vh * 2,
  },
  fieldLabel: {
    fontSize: vh * 1.4,
    color: COLORS.pink,
    textAlign: 'left',
  },
  bottomSection: {
    marginTop: vh * 10,
  },
  changePasswordButton: {
    backgroundColor: COLORS.pink,
    marginBottom: vh * 1,
  },
  backText: {
    fontSize: vh * 1.6,
    color: COLORS.pink,
    textAlign: 'center',
    marginTop: vh * 2,
  },
});

export default styles;
