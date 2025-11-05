import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
  },
  profileImage: {
    height: '100%',
    width: '100%',
    borderRadius: (vw * 22) / 2,
    alignSelf: 'center',
  },
  profileView: {
    alignSelf: 'center',
    height: vw * 22,
    width: vw * 22,
    marginTop: vh * 10,
  },
  userName: {
    textAlign: 'center',
    fontSize: vh * 2,
    marginTop: vh,
  },
  userEmail: {
    textAlign: 'center',
    fontSize: vh * 1.5,
    marginBottom: vh * 4,
  },
  row: {
    width: '100%',
    borderColor: COLORS.inputBorder,
    borderBottomWidth: 1,
    marginTop: vh,
    flexDirection: 'row',
  },
  simpleRow: {
    paddingVertical: vh,
    flexDirection: 'row',
    alignItems: 'center',
  },
  labelText: {
    fontSize: vh * 1.5,
    textAlign: 'left',
  },
  valueText: {
    fontSize: vh * 1.5,
    marginLeft: vw * 2,
    textAlign: 'left',
  },
  circleView: {
    borderWidth: 3,
    borderColor: COLORS.white,
    height: vw * 7.5,
    bottom: 0,
    right: 0,
    borderRadius: (vw * 7.5) / 2,
    width: vw * 7.5,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    backgroundColor: COLORS.lightBlue,
  },
  cameraIcon: {
    width: '55%',
    height: '55%',
    tintColor: COLORS.white,
    resizeMode: 'contain',
  },
  removeProfileButton: {
    alignSelf: 'center',
    marginTop: vh * 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: vw * 3,
    width: '45%',
    height: vh * 4,
    backgroundColor: COLORS.buttonColor,
  },
  removeImageText: {
    color: COLORS.white,
  },
});

export default styles;
