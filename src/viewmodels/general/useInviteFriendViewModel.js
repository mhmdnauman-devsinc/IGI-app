import {useState} from 'react';
import {Share, Clipboard} from 'react-native';
import {Toast} from '../../api/APIHelpers';

const useInviteFriendViewModel = () => {
  const [loading, setLoading] = useState(false);
  const appLink = 'https://igilife.com.pk/app';

  const handleCopyLink = async () => {
    try {
      await Clipboard.setString(appLink);
      Toast.success('Link copied to clipboard!');
    } catch (error) {
      Toast.error('Failed to copy link');
    }
  };

  const handleShareViaApps = async () => {
    try {
      const result = await Share.share({
        message: `Check out the IGI Life app! Download it here: ${appLink}`,
        url: appLink,
        title: 'IGI Life App',
      });
    } catch (error) {
      Toast.error('Failed to share');
    }
  };

  return {
    states: {
      loading,
      appLink,
    },
    actions: {
      handleCopyLink,
      handleShareViaApps,
    },
  };
};

export default useInviteFriendViewModel;