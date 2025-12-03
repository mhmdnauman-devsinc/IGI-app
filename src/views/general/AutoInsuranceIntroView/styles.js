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
    paddingTop: vh * 3,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: vh * 4,
  },
  carIconWrapper: {
    width: vw * 20,
    height: vw * 20,
    borderRadius: vw * 10,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  carIcon: {
    width: vw * 10,
    height: vw * 10,
    resizeMode: 'contain',
    tintColor: COLORS.lightBlue,
  },
  title: {
    fontSize: vh * 3,
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: vh * 2,
  },
  subtitle: {
    fontSize: vh * 1.8,
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: vh * 4,
    lineHeight: vh * 2.5,
  },
  requirementsContainer: {
    backgroundColor: COLORS.generalLightBlue,
    borderRadius: vw * 4,
    padding: vw * 4,
    marginBottom: vh * 3,
    borderWidth: 2,
    borderColor: COLORS.lightBlue,
    borderStyle: 'dashed',
  },
  requirementsTitle: {
    fontSize: vh * 1.8,
    color: COLORS.black,
    marginBottom: vh * 2,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: vh * 2,
  },
  checkIcon: {
    width: vw * 6,
    height: vw * 6,
    borderRadius: vw * 3,
    backgroundColor: COLORS.lightBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: vw * 3,
    marginTop: vh * 0.2,
  },
  checkImage: {
    width: vw * 3,
    height: vw * 3,
    resizeMode: 'contain',
    tintColor: COLORS.white,
  },
  requirementText: {
    flex: 1,
  },
  reqTitle: {
    fontSize: vh * 1.6,
    color: COLORS.black,
    marginBottom: vh * 0.3,
  },
  reqDescription: {
    fontSize: vh * 1.4,
    color: COLORS.gray,
    lineHeight: vh * 1.8,
  },
  timeInfo: {
    fontSize: vh * 1.4,
    color: COLORS.gray,
    textAlign: 'center',
    lineHeight: vh * 2,
  },
  buttonContainer: {
    paddingHorizontal: vw * 4,
    paddingBottom: vh * 4,
  },
  referenceButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: vh * 2,
  },
  referenceText: {
    fontSize: vh * 1.4,
    color: COLORS.gray,
  },
  referenceLink: {
    fontSize: vh * 1.4,
    color: COLORS.lightBlue,
  },
});

export default styles;
