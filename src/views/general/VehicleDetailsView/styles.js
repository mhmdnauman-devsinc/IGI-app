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
  label: {
    fontSize: vh * 1.8,
    color: COLORS.black,
    marginBottom: vh * 1,
    marginTop: vh * 2,
    textAlign: 'left',
  },
  sectionTitle: {
    fontSize: vh * 2,
    color: COLORS.black,
    marginBottom: vh * 2,
    marginTop: vh * 3,
    textAlign: 'left',
    fontWeight: 'bold',
  },
  picker: {
    marginBottom: vh * 1,
  },
  input: {
    marginBottom: vh * 1,
  },
  priceNote: {
    fontSize: vh * 1.3,
    color: COLORS.gray,
    marginTop: vh * 1,
    lineHeight: vh * 1.8,
  },
  buttonContainer: {
    paddingHorizontal: vw * 4,
    paddingBottom: vh * 4,
  },
  vehicleMarketPrice: {
    paddingHorizontal: vw * 2,
    paddingVertical: vh * 2,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
  },
});

export default styles;
