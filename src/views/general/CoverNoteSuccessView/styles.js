import {StyleSheet} from 'react-native';
import {vw, vh, COLORS} from '../../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundColor,
  },
  content: {
    flex: 1,
    paddingHorizontal: vw * 4,
    paddingTop: vh * 4,
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: vh * 4,
  },
  successIcon: {
    width: vw * 20,
    height: vw * 20,
    borderRadius: vw * 10,
    backgroundColor: '#E8F5E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: vh * 3,
  },
  checkIcon: {
    width: vw * 10,
    height: vw * 10,
    resizeMode: 'contain',
    tintColor: '#4CAF50',
  },
  successTitle: {
    fontSize: vh * 3,
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: vh * 2,
  },
  successSubtitle: {
    fontSize: vh * 1.6,
    color: COLORS.gray,
    textAlign: 'center',
    lineHeight: vh * 2.2,
  },
  detailsSection: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 4,
    padding: vw * 4,
    marginBottom: vh * 3,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: vh * 1.5,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  detailLabel: {
    fontSize: vh * 1.6,
    color: COLORS.gray,
  },
  detailValue: {
    fontSize: vh * 1.6,
    color: COLORS.black,
  },
  warningSection: {
    backgroundColor: '#FFF3E0',
    borderRadius: vw * 4,
    padding: vw * 4,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vh * 3,
  },
  warningIcon: {
    width: vw * 8,
    height: vw * 8,
    borderRadius: vw * 4,
    backgroundColor: '#FF9800',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: vw * 3,
  },
  warningImage: {
    width: vw * 4,
    height: vw * 4,
    resizeMode: 'contain',
    tintColor: COLORS.white,
  },
  warningText: {
    flex: 1,
    fontSize: vh * 1.4,
    color: '#E65100',
    lineHeight: vh * 1.8,
  },
  buttonContainer: {
    paddingHorizontal: vw * 4,
    paddingBottom: vh * 4,
  },
});

export default styles;