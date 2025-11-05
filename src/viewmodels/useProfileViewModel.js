import {useCallback, useState} from 'react';
import {setUser} from '../redux/authSlice';
import {Toast, getMessage} from '../api/APIHelpers';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {useDispatch, useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {Alert} from 'react-native';

const useProfileViewModel = () => {
  const dispatch = useDispatch();
  const {selectedPolicyObject, selectedPolicy} = useSelector(
    state => state.general,
  );
  const {user} = useSelector(state => state.auth);
  const [userData, setUseData] = useState(null);
  const [uploadLoading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [removeLoading, setRemoveLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );
  const loadData = async () => {
    try {
      setLoading(true);
      const res = await post(
        endpoints.personalDetails.details,
        selectedPolicy,
        false,
      );
      if (res?.success) {
        setUseData(res?.data);
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const promptImageOrCamera = () => {
    Alert.alert('Update Profile Picture', 'Selcet Image', [
      {
        text: 'Camera',
        onPress: () => handleImage('camera'),
      },
      {text: 'Photos', onPress: () => handleImage('photo')},
    ]);
  };

  const onPressRemoveImage = async () => {
    try {
      setRemoveLoading(true);
      const res = await post(endpoints.auth.removeImage, user?.id, false);
      if (res?.success) {
        const temp = {...user};
        temp.profileImage = null;
        dispatch(setUser(temp));
      }
    } catch (e) {
      console.log(e);
      Toast.error(getMessage(e));
    } finally {
      setRemoveLoading(false);
    }
  };

  const handleImage = async type => {
    try {
      let result;
      let options = {
        quality: 1,
        cameraType: 'back',
        selectionLimit: 1,
      };
      if (type === 'camera') {
        result = await launchCamera(options);
      } else {
        result = await launchImageLibrary(options);
      }
      let res = result?.assets[0];
      let _img = {
        uri: res?.uri,
        type: res?.type,
        name: res?.fileName,
      };
      setUploading(true);
      const _res = await post(
        endpoints.auth.uplaodProfileImage,
        {file: _img},
        true,
      );
      if (_res?.success) {
        const temp = {...user};
        temp.profileImage = _res?.data?.profileImage;
        dispatch(setUser(temp));
      } else {
        throw new Error(res);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setUploading(false);
    }
  };

  const data = [
    {
      id: 1,
      label: 'Name',
      value: userData?.policyOwnerName
        ? typeof userData?.policyOwnerName == 'string'
          ? userData?.policyOwnerName?.trim()
          : null
        : null,
    },
    {
      id: 2,
      label: 'CNIC Number',
      value: userData?.ownerCnic ?? '-',
    },
    {
      id: 3,
      label: 'Email Address',
      value: userData?.clientEmailAddress ?? '-',
    },
    // {
    //   id: 4,
    //   label: 'Gender',
    //   value: userData?.gender ?? '-',
    // },
    // {
    //   id: 5,
    //   label: 'Date of Birth',
    //   value: userData?.dateOfBirth
    //     ? moment(userData?.dateOfBirth, 'YYYY-MM-DD').format('DD-MM-YYYY')
    //     : '-',
    // },
    // {
    //   id: 6,
    //   label: 'Phone Number',
    //   value: userData?.mobileNumber,
    // },
  ];

  return {
    states: {
      data,
      name: userData?.policyOwnerName
        ? typeof userData?.policyOwnerName == 'string'
          ? userData?.policyOwnerName?.trim()
          : null
        : null,
      email: userData?.emailAddress,
      loading,
      user,
      uploadLoading,
      removeLoading,
      selectedPolicyObject,
    },
    functions: {
      promptImageOrCamera,
      onPressRemoveImage,
    },
  };
};

export default useProfileViewModel;
