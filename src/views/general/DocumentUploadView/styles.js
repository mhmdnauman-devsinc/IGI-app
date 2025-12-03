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
  sectionTitle: {
    fontSize: vh * 1.8,
    color: COLORS.black,
    marginBottom: vh * 2,
    marginTop: vh * 2,
    textAlign: 'left',
  },
  documentCard: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 3,
    padding: vw * 4,
    marginBottom: vh * 1.5,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  uploadedCard: {
    borderColor: COLORS.lightBlue,
    backgroundColor: '#F0F8FF',
  },
  documentContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  documentIcon: {
    width: vw * 12,
    height: vw * 12,
    borderRadius: vw * 2,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: vw * 3,
  },
  uploadedIcon: {
    backgroundColor: COLORS.lightBlue,
  },
  iconImage: {
    width: vw * 6,
    height: vw * 6,
    resizeMode: 'contain',
    tintColor: COLORS.gray,
  },
  documentText: {
    flex: 1,
  },
  documentTitle: {
    fontSize: vh * 1.6,
    color: COLORS.black,
    marginBottom: vh * 0.3,
  },
  documentSubtitle: {
    fontSize: vh * 1.3,
    color: COLORS.gray,
  },
  uploadedText: {
    color: COLORS.lightBlue,
  },
  uploadIcon: {
    width: vw * 5,
    height: vw * 5,
    resizeMode: 'contain',
    tintColor: COLORS.gray,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  photoCard: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: COLORS.white,
    borderRadius: vw * 3,
    marginBottom: vh * 2,
    borderWidth: 2,
    borderColor: COLORS.lightBlue,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoCardWide: {
    width: '100%',
    height: vh * 8,
    backgroundColor: COLORS.white,
    borderRadius: vw * 3,
    marginBottom: vh * 2,
    borderWidth: 2,
    borderColor: COLORS.lightBlue,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  capturedCard: {
    backgroundColor: '#F0F8FF',
    borderStyle: 'solid',
  },
  photoContent: {
    alignItems: 'center',
  },
  cameraIcon: {
    width: vw * 8,
    height: vw * 8,
    resizeMode: 'contain',
    tintColor: COLORS.lightBlue,
    marginBottom: vh * 1,
  },
  photoTitle: {
    fontSize: vh * 1.4,
    color: COLORS.lightBlue,
    textAlign: 'center',
  },
  inputLabel: {
    fontSize: vh * 1.6,
    color: COLORS.black,
    marginBottom: vh * 1,
    marginTop: vh * 1,
    textAlign: 'left',
  },
  input: {
    marginBottom: vh * 1,
  },
  buttonContainer: {
    paddingHorizontal: vw * 4,
    paddingBottom: vh * 4,
  },
});

export default styles;
