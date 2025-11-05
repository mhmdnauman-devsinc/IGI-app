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
    resizeMode: 'cover',
    height: vh * 30,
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
  border: {
    borderColor: COLORS.inputBorder,
    borderTopWidth: 1,
    paddingTop: vh * 1.5,
    marginTop: vh,
    marginBottom: vh,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vh * 0.7,
  },
  bulletIcon: {
    width: vw * 4,
    height: vh * 2,
    marginRight: vw * 2,
    resizeMode: 'contain',
  },
  bulletText: {
    fontSize: vw * 3.6,
  },
  button: {
    backgroundColor: COLORS.triFitButton,
    color: COLORS.black,
    borderRadius: 12,
  },
  buttonText: {
    fontSize: vw * 3.8,
    color: COLORS.black,
  },
  linkText: {
    marginTop: vh * 1.5,
    fontSize: vw * 3.2,
    textDecorationLine: 'underline',
    paddingBottom: vh,
  },
  benefit: {
    paddingHorizontal: vw * 4,
    marginBottom: vh * 2,
  },
  terms: {
    textDecorationLine: 'underline',
    paddingVertical: vh,
    fontSize: vw * 3.8,
    color: COLORS.termsLink,
  },
});

export default styles;
