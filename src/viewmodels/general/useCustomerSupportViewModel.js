import {useState} from 'react';
import {Linking, Platform} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {Toast} from '../../api/APIHelpers';

const useCustomerSupportViewModel = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const handleCallNow = () => {
    const phoneNumber = '021-35369661';
    const link = Platform.OS === 'android' ? `tel:${phoneNumber}` : `telprompt:${phoneNumber}`;
    Linking.openURL(link).catch(err => {
      console.error('Failed to open dialer', err);
      Toast.error('Unable to open dialer');
    });
  };

  const handleSendEmail = () => {
    const email = 'support@igilife.com.pk';
    const subject = 'Customer Support Request';
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
    
    Linking.openURL(mailtoUrl).catch(err => {
      console.error('Failed to open email client', err);
      Toast.error('Unable to open email client');
    });
  };

  const handleLiveChat = () => {
    Toast.success('Live chat coming soon');
  };

  const handleFAQs = () => {
    Toast.success('FAQs coming soon');
  };

  const handleVisitBranch = () => {
    Toast.success('Branch locator coming soon');
  };

  return {
    states: {
      loading,
    },
    actions: {
      handleCallNow,
      handleSendEmail,
      handleLiveChat,
      handleFAQs,
      handleVisitBranch,
    },
  };
};

export default useCustomerSupportViewModel;