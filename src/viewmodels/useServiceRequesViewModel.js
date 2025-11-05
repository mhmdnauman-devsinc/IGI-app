/* eslint-disable eqeqeq */
/* eslint-disable react-hooks/exhaustive-deps */
import {useNavigation} from '@react-navigation/native';
import {useEffect, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Toast, getMessage} from '../api/APIHelpers';
import {Alert, Linking, PermissionsAndroid, Platform} from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {post} from '../api/fetchHelpers';
import {endpoints, pages_base_url} from '../api/config';
import moment from 'moment';
import RNFetchBlob from 'react-native-blob-util';
import FileViewer from 'react-native-file-viewer';
import {setRequestTypes} from '../redux/generalSlice';

const useServieRequestViewModel = ({route}) => {
  const dispatch = useDispatch();
  const {requestTypes, selectedPolicy} = useSelector(state => state.general);
  const {value} = route?.params || {};
  const navigation = useNavigation();
  const [selectedSr, setSelectedSr] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [imageObject, setImageObject] = useState(null);
  const [showTwoButtonModal, setShowTwoButtonModal] = useState(false);
  const [selecetdBene, setSelectedBen] = useState(null);
  const [imageLoading, setImageLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [imageIndex, setImageIndex] = useState(null);
  const [getSrLoading, setGetSRLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (value) {
      let selectedType = requestTypes?.find(
        request => request?.ServiceDescription === value,
      );
      setSelectedSr(selectedType);
      navigation.setOptions({headerTitle: value});
    }
  }, [value]);

  useEffect(() => {
    if (selectedSr?.ServiceDescription) {
      navigation.setOptions({headerTitle: selectedSr.ServiceDescription});
    }
  }, [selectedSr]);

  const onSelectBene = benef => {
    setSelectedBen(benef);
    let temp = JSON.parse(JSON.stringify(selectedSr));
    temp?.ServiceRequestFields?.map((item, _index) => {
      if (item?.Label === 'Full Name') {
        item.value = benef?.BeneficiaryName;
      }
      if (item?.Label === 'CNIC Number') {
        item.value = benef?.CnicNumber;
      }
      if (item?.Label === 'Contact Number') {
        item.value = benef?.ContactNumber;
      }
      if (item?.Label === 'Date of Birth') {
        item.value = moment(benef?.DateOfBirth, 'YYYY-MM-DD').format(
          'DD-MM-YYYY',
        );
      }
      if (item?.Label === 'Gender') {
        item.value = benef?.Gender;
      }
      if (
        item?.Label === 'Relation with Insured' ||
        item?.Label === 'Relation with Covered Person'
      ) {
        item.value = benef?.RelationWithInsured;
      }
      if (item?.Label === 'Share Percentage out of 100') {
        item.value = benef?.SharePercentage;
      }
    });
    setSelectedSr(temp);
  };

  const promptImageOrCamera = index => {
    Alert.alert('Select Image', 'Attach Copy Of CNIC', [
      {
        text: 'Camera',
        onPress: () => handleImage('camera', index),
      },
      {text: 'Photos', onPress: () => handleImage('photo', index)},
    ]);
  };

  const onPressFieldButton = field => {
    if (field?.DataType === 'InternalURL') {
      navigation.navigate(field?.DefaultValue, {data: selectedSr});
    } else {
      Linking.openURL(field?.DefaultValue);
    }
  };

  const handleImage = async (type, index) => {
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
      setImageIndex(index);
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
        onChangeValue(res?.data, imageIndex);
      }
    } catch (e) {
      Toast.error(getMessage(e));
      console.log('Error', e);
    } finally {
      setImageLoading(false);
    }
  };

  const onPressClose = () => {
    setImageObject(null);
    setShowPreviewModal(false);
  };
  const handleModalVisibility = boolean => setShowModal(boolean);

  const handleTwoButtonModalVisiblity = boolean =>
    setShowTwoButtonModal(boolean);

  const onSelectValue = (fieldName, value) => {
    if (fieldName == 'SR') {
      if (value?.name === 'Vitality membership request') {
        navigation.navigate('VitalityMemberShip', {
          data: {
            sR_TypeId: value?.Id,
            policyNumber: selectedPolicy,
            serviceRequestDetails: [
              {
                key: 'Gen1',
                value: selectedPolicy,
              },
            ],
          },
        });
        return;
      }

      setSelectedSr(null);
      setTimeout(() => {
        setSelectedSr(value);
      }, 250);
    }
  };

  const requestStoragePermission = async () => {
    try {
      if (Platform.OS == 'android' && Platform.Version < 33) {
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

  const onPressSubmitRequest = async () => {
    try {
      if (!value) {
        if (!selectedSr) {
          throw new Error('Please Select Service Request');
        }
        let selectedIndex = null;
        let isSelected = selectedSr?.ServiceRequestFields?.some(
          (field, index) => {
            if (
              (field?.value == undefined ||
                field?.value == null ||
                (field?.value &&
                  typeof field?.value == 'string' &&
                  field?.value?.trim() == '')) &&
              field?.IsMandatory
            ) {
              selectedIndex = index;
              return true;
            }
          },
        );
        if (isSelected && selectedIndex !== null) {
          throw new Error(
            `${selectedSr?.ServiceRequestFields[selectedIndex]?.Label} is required`,
          );
        }
        selectedSr?.ServiceRequestFields?.forEach(field => {
          if (field?.value && field?.Regex) {
            if (!field?.value?.match(field?.Regex)) {
              throw new Error(field?.ErrorMessage);
            }
          }
          if (field?.TextBox && field?.value == 'Yes') {
            const comment = field?.inCaseOfYes;
            if (
              !comment ||
              (typeof comment === 'string' && comment?.trim() === '')
            ) {
              throw new Error('Please Enter Comments');
            }
          }
        });

        if (selectedSr?.ServiceRequestValidations?.length > 0) {
          const operators = {
            '>': (a, b) => a > b,
            '<': (a, b) => a < b,
            '==': (a, b) => a == b,
            '===': (a, b) => a === b,
            '>=': (a, b) => a >= b,
            '<=': (a, b) => a <= b,
            '!=': (a, b) => a != b,
          };
          selectedSr?.ServiceRequestValidations?.forEach(validation => {
            let firstFieldObject = selectedSr?.ServiceRequestFields?.find(
              field => field?.DBField_Name === validation?.Field1,
            );
            let secondFieldObject = selectedSr?.ServiceRequestFields?.find(
              field => field?.DBField_Name === validation?.Field2,
            );
            const firstField = parseFloat(
              firstFieldObject?.value.replace(/,/g, ''),
            );
            const secondField = parseFloat(
              secondFieldObject?.value.replace(/,/g, ''),
            );
            let ValidationExpression = validation?.ValidationExpression;
            if (
              operators[ValidationExpression](
                parseFloat(firstField),
                parseFloat(secondField),
              )
            ) {
              throw new Error(validation?.ErrorMessage);
            }
          });
        }
        let apiData = {
          sR_TypeId: selectedSr?.Id,
          policyNumber: selectedPolicy,
        };
        let serviceRequestDetails = [];
        selectedSr?.ServiceRequestFields?.forEach(field => {
          serviceRequestDetails.push({
            key: field?.DBField_Name,
            value:
              field?.TextBox && field?.value == 'Yes'
                ? field?.value + ';' + field?.inCaseOfYes
                : typeof field?.value == 'object'
                ? field?.value?.name
                : field?.value ?? '',
          });
        });

        apiData.serviceRequestDetails = serviceRequestDetails;
        setLoading(true);
        const res = await post(endpoints.serviceRequest.create, apiData, false);
        if (res?.success) {
          let temp = JSON.parse(JSON.stringify(selectedSr));
          temp.ServiceRequestFields.forEach(field => {
            field.value = null;
          });
          setSelectedSr(temp);
          setMessage(res?.message);
          handleModalVisibility(true);
        }
      } else {
        const permissionGranted = await requestStoragePermission();
        if (permissionGranted) {
          let apiData = {
            PolicyNumber: selectedPolicy,
          };
          selectedSr?.ServiceRequestFields?.forEach(field => {
            if (field?.Label == 'From Date') {
              apiData['fromDate'] = field?.value;
            } else if (field?.Label == 'To Date') {
              apiData['toDate'] = field?.value;
            }
          });
          if (!apiData?.fromDate) {
            throw new Error('Please Select From Date');
          }
          if (!apiData?.toDate) {
            throw new Error('Please Select To Date');
          }

          var firstDate = moment(apiData?.fromDate, 'DD-MM-YYYY');
          var secondDate = moment(apiData?.toDate, 'DD-MM-YYYY');
          var durationInMonths = secondDate.diff(firstDate, 'months');
          var adjustedFirstDate = firstDate.add(durationInMonths, 'months');
          var durationInDays = secondDate.diff(adjustedFirstDate, 'days');
          let combined = `${durationInMonths}.${durationInDays}`;
          if (
            combined.split('.')[0] > 3 ||
            (combined.split('.')[0] == 3 && combined.split('.')[1] > 0)
          ) {
            throw new Error(
              'Statement exceeding 3 months cannot be requested ',
            );
          }
          apiData.fromDate = moment(apiData?.fromDate, 'DD-MM-YYYY').format(
            'YYYY-MM-DD',
          );
          apiData.toDate = moment(apiData?.toDate, 'DD-MM-YYYY').format(
            'YYYY-MM-DD',
          );
          setLoading(true);
          let res = await post(
            endpoints.serviceRequest.downloadPdf,
            apiData,
            false,
          );
          if (res?.filebytes) {
            const dir =
              Platform.OS === 'android'
                ? RNFetchBlob.fs.dirs.DownloadDir
                : RNFetchBlob.fs.dirs.DocumentDir;
            const filePath =
              dir + `/accountStament${Math.floor(Math.random() * 1000)}.pdf`;
            RNFetchBlob.fs
              .writeFile(filePath, res?.filebytes, 'base64')
              .then(() => {
                FileViewer.open(filePath);
                Toast.success('File Downloaded');
                navigation.goBack();
              })
              .catch(error => {
                throw new Error(error);
              });
          } else {
            throw new Error('Error while creating pdf');
          }
        } else {
          throw new Error('Permission not granted');
        }
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const onPressContinue = () => {
    navigation.goBack();
  };
  const onPressTerms = () =>
    navigation.navigate('WebView', {
      title: 'Terms & Conditions',
      link: pages_base_url + 'LoanTermAndConditions',
    });
  const onPressYes = () => {
    handleTwoButtonModalVisiblity(false);
    onPressSubmitRequest();
  };
  const getServieRequests = async policyNumber => {
    try {
      setGetSRLoading(true);
      let res = await post(endpoints.general.requestTypes, policyNumber, false);
      res = JSON.parse(res);
      if (res?.success) {
        const requestList = res?.data;
        dispatch(setRequestTypes(requestList));
        if (selectedSr) {
          const updatedSelected = requestList.find(
            req => req?.Id === selectedSr?.Id,
          );
          if (updatedSelected) {
            setSelectedSr(updatedSelected);
          }
        }
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setGetSRLoading(false);
    }
  };
  const onChangeValue = (text, index, type) => {
    let temp = JSON.parse(JSON.stringify(selectedSr));
    if (temp?.ServiceRequestFields[index].FromPolicy) {
      getServieRequests(text?.name);
      return;
    }
    if (selectedSr?.Id === 27) {
      if (
        temp?.ServiceRequestFields[index].Id == 235 ||
        temp?.ServiceRequestFields[index].Id == 236
      ) {
        let selectedItemIndex = temp?.ServiceRequestFields?.findIndex(
          item => item?.Id === 237 || item?.Id == 238,
        );
        temp.ServiceRequestFields[selectedItemIndex].value = text?.value;
      }
    }
    if (type) {
      temp.ServiceRequestFields[index].inCaseOfYes = text;
    } else {
      temp.ServiceRequestFields[index].value = text;
    }
    setSelectedSr(temp);
  };
  return {
    states: {
      value,
      data:
        requestTypes?.length > 0
          ? requestTypes?.map(item => ({
              ...item,
              name: item?.ServiceDescription,
            }))
          : [],
      imageLoading,
      imageObject,
      showPreviewModal,
      selectedSr,
      showModal,
      loading,
      showTwoButtonModal,
      selecetdBene,
      message,
      scrollRef,
      selectedPolicy,
      getSrLoading,
    },
    functions: {
      onSelectValue,
      onPressSubmitRequest,
      handleModalVisibility,
      handleTwoButtonModalVisiblity,
      onPressYes,
      onPressTerms,
      onChangeValue,
      promptImageOrCamera,
      onPressClose,
      onSelectImage,
      onSelectBene,
      onPressContinue,
      onPressFieldButton,
    },
  };
};
export default useServieRequestViewModel;
