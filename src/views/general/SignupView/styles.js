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
  uploadButton: {
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: vw * 2,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 2,
    marginVertical: vh * 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadText: {
    fontSize: vh * 1.55,
    color: COLORS.black + '88',
  },
  signupButton: {
    backgroundColor: COLORS.pink,
    marginBottom: vh * 1,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: vh * 2,
  },
  loginText: {
    fontSize: vh * 1.6,
    color: COLORS.black,
  },
  loginLink: {
    fontSize: vh * 1.6,
    color: COLORS.pink,
  },
});

export default styles;
