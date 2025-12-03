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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: vh * 2,
  },
  sectionTitle: {
    fontSize: vh * 1.8,
    color: COLORS.black,
    marginBottom: vh * 3,
    textAlign: 'left',
  },
  typeCard: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 4,
    padding: vw * 4,
    marginBottom: vh * 2,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
  },
  selectedCard: {
    borderColor: COLORS.lightBlue,
    backgroundColor: '#F0F8FF',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: vw * 12,
    height: vw * 12,
    borderRadius: vw * 2,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: vw * 3,
  },
  typeIcon: {
    width: vw * 7,
    height: vw * 7,
    resizeMode: 'contain',
    tintColor: COLORS.lightBlue,
  },
  checkIcon: {
    width: vw * 7,
    height: vw * 7,
    resizeMode: 'contain',
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vh * 1,
    marginRight: vw * 2,
  },
  typeTitle: {
    fontSize: vh * 2,
    color: COLORS.black,
    textAlign: 'left',
  },
  typeDescription: {
    fontSize: vh * 1.4,
    color: COLORS.gray,
    lineHeight: vh * 2,
    textAlign: 'left',
  },
  radioButton: {
    width: vw * 6,
    height: vw * 6,
    borderRadius: vw * 3,
    borderWidth: 2,
    borderColor: COLORS.gray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedRadio: {
    borderColor: COLORS.lightBlue,
  },
  radioInner: {
    width: vw * 3,
    height: vw * 3,
    borderRadius: vw * 1.5,
    backgroundColor: COLORS.lightBlue,
  },
  buttonContainer: {
    paddingHorizontal: vw * 4,
    paddingBottom: vh * 4,
  },
});

export default styles;
