import {StyleSheet} from 'react-native';
import {vw, vh, COLORS} from '../../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: vh * 2,
    paddingBottom: vh * 2,
    paddingHorizontal: vw * 4,
  },
  headerBackground: {
    resizeMode: 'cover',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: vw * 10,
    height: vw * 10,
    borderRadius: vw * 2,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: vw * 3,
  },
  headerIcon: {
    width: vw * 6,
    height: vw * 6,
    resizeMode: 'contain',
  },
  headerTitle: {
    fontSize: vh * 2.2,
    color: COLORS.white,
  },
  notificationIcon: {
    width: vw * 6,
    height: vw * 6,
    resizeMode: 'contain',
    tintColor: COLORS.white,
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: vw * 4,
  },
  summaryContainer: {
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
  },
  summaryCard: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 3,
    padding: vw * 3,
    marginRight: vw * 3,
    minWidth: vw * 60,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryIcon: {
    width: vw * 8,
    height: vw * 8,
    resizeMode: 'contain',
    tintColor: COLORS.black,
    marginRight: vw * 3,
  },
  summaryTextContainer: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: vh * 1.2,
    color: COLORS.gray,
    marginBottom: vh * 0.3,
  },
  summaryValue: {
    fontSize: vh * 1.4,
    color: COLORS.black,
  },
  policiesContainer: {
    marginBottom: vh * 3,
  },
  policyCard: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 4,
    padding: vw * 4,
    marginBottom: vh * 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  policyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vh * 2,
  },
  policyIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  policyIconBg: {
    width: vw * 12,
    height: vw * 12,
    borderRadius: vw * 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: vw * 3,
  },
  policyIcon: {
    width: vw * 6,
    height: vw * 6,
    resizeMode: 'contain',
    tintColor: COLORS.black,
  },
  policyInfo: {
    flex: 1,
  },
  policyType: {
    fontSize: vh * 1.8,
    color: COLORS.black,
    marginBottom: vh * 0.3,
  },
  policyNumber: {
    fontSize: vh * 1.3,
    color: COLORS.gray,
  },
  statusBadge: {
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 0.5,
    borderRadius: vw * 2,
  },
  statusText: {
    fontSize: vh * 1.2,
    color: COLORS.white,
  },
  policyDetails: {
    marginBottom: vh * 2,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vh * 1,
  },
  detailLabel: {
    fontSize: vh * 1.4,
    color: COLORS.gray,
    flex: 1,
  },
  detailValue: {
    fontSize: vh * 1.4,
    color: COLORS.black,
    textAlign: 'right',
    flex: 1,
  },
  policyActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewDetailsButton: {
    borderWidth: 1,
    borderColor: '#2196F3',
    borderRadius: vw * 2,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 1,
    marginRight: vw * 3,
  },
  viewDetailsText: {
    fontSize: vh * 1.4,
    color: '#2196F3',
    textAlign: 'center',
  },
  downloadButton: {
    backgroundColor: '#F5F5F5',
    borderRadius: vw * 2,
    padding: vw * 3,
  },
  downloadIcon: {
    width: vw * 5,
    height: vw * 5,
    resizeMode: 'contain',
    tintColor: COLORS.gray,
  },
});

export default styles;
