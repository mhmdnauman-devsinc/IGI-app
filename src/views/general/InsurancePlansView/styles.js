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
  planCard: {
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
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vh * 1,
  },
  planTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  planHeadingContainer: {
    flexDirection: 'col',
    alignItems: 'flex-start',
  },
  shieldIcon: {
    width: vw * 6,
    height: vw * 6,
    resizeMode: 'contain',
    tintColor: COLORS.lightBlue,
    marginRight: vw * 2,
  },
  planTitle: {
    fontSize: vh * 1.8,
    color: COLORS.black,
    flexWrap: 'wrap',
    width: vw * 60,
    textAlign: 'left',
    marginBottom: 4,
  },
  planSubtitle: {
    fontSize: vh * 1.3,
    color: COLORS.green,
    backgroundColor: COLORS.lightSeaGreen,
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 1,
    borderRadius: vw * 4,
    width: vw * 28,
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
  planPrice: {
    fontSize: vh * 2.5,
    color: COLORS.black,
    marginBottom: vh * 0.3,
    textAlign: 'left',
  },
  priceLabel: {
    fontSize: vh * 1.3,
    color: COLORS.gray,
    marginBottom: vh * 2,
    textAlign: 'left',
  },
  featuresContainer: {
    marginTop: vh * 1,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vh * 1,
  },
  checkIcon: {
    width: vw * 4,
    height: vw * 4,
    resizeMode: 'contain',
    tintColor: COLORS.lightBlue,
    marginRight: vw * 2,
  },
  featureText: {
    fontSize: vh * 1.4,
    color: COLORS.black,
  },
  addOnsSection: {
    marginTop: vh * 2,
    marginBottom: vh * 2,
    backgroundColor: COLORS.white,
    borderRadius: vw * 3,
    marginBottom: vh * 2,
    borderColor: COLORS.lightGray,
    borderWidth: 1,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
  },
  sectionTitle: {
    fontSize: vh * 1.8,
    color: COLORS.black,
    marginBottom: vh * 2,
    textAlign: 'left',
  },
  addonItem: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 3,
    padding: vw * 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addonInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trackerIcon: {
    width: vw * 10,
    height: vw * 10,
    resizeMode: 'contain',
    tintColor: '#FF5722',
    marginRight: vw * 3,
    backgroundColor: COLORS.lightSeaGreen,
    padding: 12,
    borderRadius: 10,
  },
  addonTitle: {
    fontSize: vh * 1.6,
    color: COLORS.black,
  },
  addonPrice: {
    fontSize: vh * 1.3,
    color: COLORS.gray,
  },
  discountSection: {
    marginBottom: vh * 2,
    backgroundColor: COLORS.white,
    borderRadius: vw * 3,
    marginBottom: vh * 2,
    borderColor: COLORS.lightGray,
    borderWidth: 1,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
  },
  discountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: vw * 10,
    paddingVertical: vh * 2,
  },
  discountInput: {
    flex: 1,
    marginRight: vw * 3,
    width: vw * 60,
  },
  applyButton: {
    backgroundColor: COLORS.lightBlue,
    paddingHorizontal: vw * 6,
    paddingVertical: vh * 1.5,
    borderRadius: vw * 2,
  },
  applyText: {
    fontSize: vh * 1.4,
    color: COLORS.white,
  },
  summarySection: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 3,
    padding: vw * 4,
    marginTop: vh * 2,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: vh * 1.6,
    color: COLORS.gray,
  },
  summaryValue: {
    fontSize: vh * 2,
    color: COLORS.black,
  },
  buttonContainer: {
    paddingHorizontal: vw * 4,
    paddingBottom: vh * 4,
  },
  trackerDropdownContainer: {
    marginTop: vh * 2,
    paddingTop: vh * 2,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  dropdownLabel: {
    fontSize: vh * 1.4,
    color: COLORS.black,
    marginBottom: vh * 1,
  },
});

export default styles;
