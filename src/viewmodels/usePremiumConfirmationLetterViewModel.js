import {useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {PermissionsAndroid, Platform} from 'react-native';
import RNFetchBlob from 'react-native-blob-util';
import FileViewer from 'react-native-file-viewer';
import RNFS from 'react-native-fs';
import {Toast} from '../api/APIHelpers';

const usePremiumConfirmationLetterViewModel = ({navigation}) => {
  const {user} = useSelector(state => state.auth);
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);

  const policyList = useMemo(() => {
    return user?.policyList?.map(record => ({
      ...record,
      name: record?.policyNumber,
      value: record?.policyNumber,
    }));
  }, [user]);

  const onSelectPolicy = async data => {
    setSelectedPolicy(data);
    try {
      setLoading(true);
      const res = await post(
        endpoints.serviceRequest.premiumConfirmationLetter,
        data?.value,
        false,
      );
      if (res?.success) {
        setFile(res?.data);
      }
    } catch (e) {
      setFile(null);
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  const requestStoragePermission = async () => {
    try {
      if (Platform.OS === 'android' && Platform.Version < 33) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Storage Permission',
            message: 'App needs access to storage to save PDF file.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } else {
        return true;
      }
    } catch (err) {
      return false;
    }
  };
  const onPressDowload = async () => {
    try {
      const permissionGranted = await requestStoragePermission();
      if (permissionGranted) {
        const dir =
          Platform.OS === 'android'
            ? RNFetchBlob.fs.dirs.DownloadDir
            : RNFetchBlob.fs.dirs.DocumentDir;
        const filePath = dir + `/PremiumConfirmationLetter.pdf`;
        await RNFetchBlob.fs.writeFile(filePath, file, 'base64');
        if (Platform.OS === 'android') {
          await RNFS.scanFile(filePath)
            .then(() => console.log('Media scan complete'))
            .catch(err => console.log('Media scan failed', err));
        }
        await FileViewer.open(filePath);
        if (Platform.OS === 'android') {
          Toast.success('Downloaded');
        }
      }
    } catch (e) {
      console.log('Error', e);
    }
  };

  const onPressView = () => {
    navigation.navigate('Pdf', {
      data: file,
      screenName: 'Premium Confirmation Letter PDF',
    });
  };

  return {
    states: {
      policyList,
      selectedPolicy,
      loading,
      file,
    },
    functions: {
      onSelectPolicy,
      onPressDowload,
      onPressView,
    },
  };
};
export default usePremiumConfirmationLetterViewModel;
