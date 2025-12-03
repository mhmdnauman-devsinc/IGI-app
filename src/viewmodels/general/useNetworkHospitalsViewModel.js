import {useState} from 'react';
import {Linking} from 'react-native';
import {Toast} from '../../api/APIHelpers';

const useNetworkHospitalsViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [recentDownloads] = useState([
    {
      id: 1,
      name: 'Network_Hospitals_List.pdf',
      date: '12 Jun 2023',
      type: 'hospitals'
    },
    {
      id: 2,
      name: 'Panel_Workshops_List.pdf',
      date: '05 May 2023',
      type: 'workshops'
    }
  ]);

  const handleViewOnlineHospitals = () => {
    const url = 'https://www.igilife.com.pk/network-hospitals';
    Linking.openURL(url).catch(err => {
      console.error('Failed to open URL', err);
      Toast.error('Unable to open link');
    });
  };

  const handleViewOnlineWorkshops = () => {
    const url = 'https://www.igilife.com.pk/panel-workshops';
    Linking.openURL(url).catch(err => {
      console.error('Failed to open URL', err);
      Toast.error('Unable to open link');
    });
  };

  const handleDownloadPDF = (type) => {
    Toast.success(`Downloading ${type} PDF...`);
  };

  const handleOpenDownload = (item) => {
    Toast.success(`Opening ${item.name}`);
  };

  return {
    states: {
      loading,
      recentDownloads,
    },
    actions: {
      handleViewOnlineHospitals,
      handleViewOnlineWorkshops,
      handleDownloadPDF,
      handleOpenDownload,
    },
  };
};

export default useNetworkHospitalsViewModel;