import {StyleSheet} from 'react-native';
import {vw, vh, COLORS} from '../../../utils';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingTop: vh * 6,
    paddingBottom: vh * 2,
    paddingHorizontal: vw * 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: vw * 4,
  },
  backIcon: {
    width: vw * 6,
    height: vw * 6,
    tintColor: COLORS.white,
  },
  headerTitle: {
    fontSize: vh * 2.2,
    color: COLORS.white,
    fontWeight: '600',
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: vw * 4,
  },
  heroCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: vw * 4,
    padding: vw * 6,
    alignItems: 'center',
    marginVertical: vh * 3,
  },
  heroIcon: {
    width: vw * 16,
    height: vw * 16,
    backgroundColor: '#1976D2',
    borderRadius: vw * 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: vh * 2,
  },
  friendIcon: {
    width: vw * 8,
    height: vw * 8,
    tintColor: COLORS.white,
  },
  heroTitle: {
    fontSize: vh * 2.4,
    color: '#333333',
    fontWeight: '600',
    marginBottom: vh * 1,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: vh * 1.6,
    color: '#666666',
    textAlign: 'center',
    lineHeight: vh * 2.2,
  },
  shareCard: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 4,
    padding: vw * 6,
    marginBottom: vh * 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  linkLabel: {
    fontSize: vh * 1.6,
    color: '#333333',
    fontWeight: '600',
    marginBottom: vh * 2,
  },
  linkContainer: {
    backgroundColor: '#F5F5F5',
    borderRadius: vw * 3,
    padding: vw * 4,
    marginBottom: vh * 3,
  },
  linkText: {
    fontSize: vh * 1.6,
    color: '#666666',
  },
  copyButton: {
    borderColor: '#1976D2',
    borderWidth: 1,
    borderRadius: vw * 3,
    paddingVertical: vh * 1.8,
    alignItems: 'center',
    marginBottom: vh * 2,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  copyIcon: {
    width: vw * 5,
    height: vw * 5,
    tintColor: '#1976D2',
    marginRight: vw * 2,
  },
  copyButtonText: {
    fontSize: vh * 1.8,
    color: '#1976D2',
    fontWeight: '600',
  },
  orText: {
    fontSize: vh * 1.4,
    color: '#666666',
    textAlign: 'center',
    marginVertical: vh * 2,
  },
  shareButton: {
    borderRadius: vw * 3,
    paddingVertical: vh * 1.8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  shareButtonImage: {
    borderRadius: vw * 3,
  },
  shareIcon: {
    width: vw * 5,
    height: vw * 5,
    tintColor: COLORS.white,
    marginRight: vw * 2,
  },
  shareButtonText: {
    fontSize: vh * 1.8,
    color: COLORS.white,
    fontWeight: '600',
  },
  howItWorksTitle: {
    fontSize: vh * 1.8,
    color: '#333333',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: vh * 3,
  },
  stepsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: vh * 3,
  },
  stepItem: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: vw * 2,
  },
  stepIcon: {
    width: vw * 12,
    height: vw * 12,
    backgroundColor: '#E3F2FD',
    borderRadius: vw * 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: vh * 1,
  },
  stepImage: {
    width: vw * 6,
    height: vw * 6,
    tintColor: '#1976D2',
  },
  stepTitle: {
    fontSize: vh * 1.4,
    color: '#333333',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: vh * 0.5,
  },
  stepDescription: {
    fontSize: vh * 1.2,
    color: '#666666',
    textAlign: 'center',
  },
  footerText: {
    fontSize: vh * 1.4,
    color: '#666666',
    textAlign: 'center',
    lineHeight: vh * 2,
    marginBottom: vh * 3,
  },
});

export default styles;