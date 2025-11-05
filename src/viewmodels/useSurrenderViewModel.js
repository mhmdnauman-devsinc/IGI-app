import {useState} from 'react';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {Toast, getMessage} from '../api/APIHelpers';
import {Alert} from 'react-native';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {validateEmptyObject} from '../utils';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';

const useSurrenderViewModel = () => {
  const navigation = useNavigation();
  const {selectedPolicy, settings} = useSelector(state => state.general);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [imageObject, setImageObject] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedImageField, setSelectedImageField] = useState(null);
  const [imageLoading, setImageLoading] = useState(false);
  const [form, setForm] = useState({
    type: '',
  });
  const [apiData, setApiData] = useState({
    policyNumber: {
      value: selectedPolicy,
      label: 'Policy Number',
    },
    surrenderStatus: {
      value: '',
      label: 'Surrender Type',
    },
    cniC_Attachment: {
      value: '',
      label: 'Copy Of CNIC',
    },
    accountTitle: {
      value: '',
      label: 'Account Title',
    },
    accountNumber: {
      value: '',
      label: 'Account Number',
    },
    bankName: {
      value: '',
      label: 'Bank Name',
    },
    iban: {
      value: '',
      label: 'IBAN',
    },
  });
  const data = [
    {id: 1, name: 'Full Surrender'},
    {id: 2, name: 'Partial Surrender'},
  ];

  const handleModalVisibliy = boolean => setShowModal(boolean);

  const handleChange = (fieldName, value) => {
    setTimeout(() => {
      if (value === 'Partial Surrender') {
        let temp = JSON.parse(JSON.stringify(apiData));
        temp.surrenderStatus = {
          ...temp?.surrenderStatus,
          value: 2,
        };
        temp.partialSurrenderParcentage = {
          label: 'Allowed % for Partial Surrender',
          value: '',
        };
        setApiData(temp);
      } else {
        setApiData({
          ...apiData,
          surrenderStatus: {
            ...apiData?.surrenderStatus,
            value: 1,
          },
        });
      }
      setForm({...form, [fieldName]: value});
    }, 500);
  };

  const promptImageOrCamera = field => {
    Alert.alert('Select Image', '', [
      {
        text: 'Camera',
        onPress: () => handleImage('camera', field),
      },
      {text: 'Photos', onPress: () => handleImage('photo', field)},
    ]);
  };

  const handleImage = async (type, field) => {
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
      setImageObject(_img);
      if (field === 'zakatAffidavit_Attachment') {
        setAgreed(false);
      }
      setSelectedImageField(field);
      setShowPreviewModal(true);
    } catch (e) {
      console.log('Error', e);
    }
  };

  const onSelectImage = async () => {
    try {
      setShowPreviewModal(false);
      setImageLoading(true);
      const res = await post(
        endpoints.general.uploadImage,
        {file: imageObject},
        true,
      );
      if (res?.success) {
        onChangeValue(selectedImageField, res?.data);
      } else {
        throw new Error(res?.messsage);
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setImageLoading(false);
    }
  };

  const onPressClose = () => {
    setImageObject(null);
    setShowPreviewModal(false);
  };
  const onPressProceed = async () => {
    try {
      let temp = JSON.parse(JSON.stringify(apiData));
      const _apiData = validateEmptyObject(temp);
      _apiData.surrenderType = _apiData.surrenderStatus;
      if (apiData?.zakatAffidavit_Attachment) {
        _apiData.zakatAffidavit_Attachment =
          apiData.zakatAffidavit_Attachment?.value;
      }
      _apiData.isMuslim = !agreed;
      setLoading(true);
      const res = await post(
        endpoints.surrender.createRequest,
        _apiData,
        false,
      );
      if (!res?.success) {
        throw new Error(res?.messsage);
      }
      setTimeout(() => {
        let temp = {...apiData};
        for (let key in temp) {
          temp[key].value = null;
        }
        setApiData(temp);
        navigation.goBack();
      }, 1500);
      handleModalVisibliy(true);
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const onChangeValue = (fieldName, value) => {
    setApiData({
      ...apiData,
      [fieldName]: {...apiData[fieldName], value: value},
    });
  };

  const onPressCheckBox = () => setAgreed(!agreed);

  return {
    functions: {
      onPressCheckBox,
      handleChange,
      handleModalVisibliy,
      onPressProceed,
      onChangeValue,
      onSelectImage,
      onPressClose,
      promptImageOrCamera,
    },
    states: {
      disclaimer: settings?.Disclaimer,
      declaration: settings?.Declaration,
      agreed,
      data,
      form,
      loading,
      showModal,
      apiData,
      showPreviewModal,
      imageLoading,
      imageObject,
    },
  };
};

export default useSurrenderViewModel;
