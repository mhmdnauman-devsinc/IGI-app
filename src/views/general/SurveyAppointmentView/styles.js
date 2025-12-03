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
    paddingTop: vh * 2,
  },
  appointmentSection: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 4,
    padding: vw * 4,
    marginBottom: vh * 2,
  },
  sectionTitle: {
    fontSize: vh * 2,
    color: COLORS.black,
    marginBottom: vh * 2,
  },
  inputLabel: {
    fontSize: vh * 1.6,
    color: COLORS.black,
    marginBottom: vh * 1,
    marginTop: vh * 1,
  },
  datePicker: {
    marginBottom: vh * 1,
  },
  locationInput: {
    marginBottom: vh * 2,
  },
  noteContainer: {
    backgroundColor: '#E3F2FD',
    borderRadius: vw * 2,
    padding: vw * 3,
  },
  noteText: {
    fontSize: vh * 1.4,
    color: COLORS.lightBlue,
    textAlign: 'center',
  },
  infoSection: {
    backgroundColor: '#E8F5E8',
    borderRadius: vw * 4,
    padding: vw * 4,
    marginBottom: vh * 2,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: vh * 2,
  },
  infoIcon: {
    width: vw * 8,
    height: vw * 8,
    borderRadius: vw * 4,
    backgroundColor: COLORS.lightBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: vw * 3,
  },
  warningIcon: {
    backgroundColor: '#FF9800',
  },
  iconImage: {
    width: vw * 4,
    height: vw * 4,
    resizeMode: 'contain',
    tintColor: COLORS.white,
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    fontSize: vh * 1.6,
    color: COLORS.black,
    marginBottom: vh * 0.5,
  },
  infoDescription: {
    fontSize: vh * 1.4,
    color: COLORS.gray,
    lineHeight: vh * 1.8,
  },
  summarySection: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 4,
    padding: vw * 4,
    marginBottom: vh * 2,
  },
  summaryTitle: {
    fontSize: vh * 2,
    color: COLORS.black,
    marginBottom: vh * 2,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vh * 1.5,
  },
  summaryLabel: {
    fontSize: vh * 1.5,
    color: COLORS.gray,
  },
  summaryValue: {
    fontSize: vh * 1.5,
    color: COLORS.black,
  },
  discountValue: {
    color: COLORS.lightBlue,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: vh * 1,
  },
  totalLabel: {
    fontSize: vh * 1.8,
    color: COLORS.black,
  },
  totalValue: {
    fontSize: vh * 2,
    color: COLORS.black,
  },
  buttonContainer: {
    paddingHorizontal: vw * 4,
    paddingBottom: vh * 4,
  },
  submitButton: {
    backgroundColor: COLORS.lightBlue,
  },
  submitButtonDisabled: {
    backgroundColor: COLORS.disabled,
  },
});

export default styles;
