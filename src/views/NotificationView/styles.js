import {StyleSheet} from 'react-native';
import {COLORS, vh, vw} from '../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
  },
  singleNotificationView: {
    paddingLeft: vw * 2,
    borderRadius: vw * 2,
    marginTop: vh * 2,
    paddingVertical: vh * 1.5,
    borderColor: COLORS.gray,
    borderBottomWidth: 0.7,
  },
  notificationTitle: {
    color: COLORS.pureBlack,
    fontSize: vh * 1.5,
    textAlign: 'left',
  },
  notificationBody: {
    marginTop: vh * 0.5,
    textAlign: 'left',
  },
  createdAt: {
    textAlign: 'left',
    marginTop: vh,
    fontSize: vh * 1.4,
    color: COLORS.notificatonTime,
  },
  row: {
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
  },
  iconContainer: {
    marginTop: vh,
    height: vh * 3,
    width: vw * 7,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.4,
    borderColor: COLORS.gray + '77',
    borderRadius: vw,
  },
  attachementIcon: {
    width: '60%',
    height: '60%',
    resizeMode: 'contain',
  },
  attachementText: {
    marginLeft: vw * 2,
    fontSize: vh * 1.4,
    marginTop: vh * 0.5,
  },
  markAsRead: {
    fontSize: vh * 2,
  },
  smallCircle: {
    height: vw * 4,
    width: vw * 4,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (vw * 4) / 2,
    marginLeft: vw * 2,
    borderColor: COLORS.pureBlack,
  },
  tickIcon: {
    width: '70%',
    tintColor: COLORS.pureBlack,
    height: '70%',
    resizeMode: 'contain',
  },
  markRead: {
    textAlign: 'left',
    marginTop: vh,
    color: COLORS.black,
    textDecorationLine: 'underline',
  },
  smallLoader: {
    alignSelf: 'flex-start',
  },
});

export default styles;
