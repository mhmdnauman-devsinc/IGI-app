import {useState, useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useSelector, useDispatch} from 'react-redux';
import {Alert} from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {generalPost, generalPatch} from '../../api/fetchHelpers';
import {setFormData, setFormErrors} from '../../redux/generalSlice';
import {validateField} from '../../utils/formValidation';
import {Toast} from '../../api/APIHelpers';

const useDocumentUploadViewModel = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {
    productDetails,
    formData: reduxFormData,
    formErrors,
    proposalId,
  } = useSelector(state => state.general);
  const [documents, setDocuments] = useState({});

  const handleDocumentUpload = fieldName => {
    Alert.alert('Select Document', 'Choose an option', [
      {
        text: 'Camera',
        onPress: () => openImagePicker(fieldName, 'camera'),
      },
      {
        text: 'Gallery',
        onPress: () => openImagePicker(fieldName, 'gallery'),
      },
      {
        text: 'Cancel',
        style: 'cancel',
      },
    ]);
  };

  const openImagePicker = async (fieldName, type) => {
    try {
      let result;
      const options = {
        quality: 0.8,
        mediaType: 'photo',
        selectionLimit: 1,
      };

      if (type === 'camera') {
        result = await launchCamera(options);
      } else {
        result = await launchImageLibrary(options);
      }

      if (result?.assets && result.assets[0]) {
        const asset = result.assets[0];
        const imageData = {
          uri: asset.uri,
          type: asset.type,
          name: asset.fileName || `document_${Date.now()}.jpg`,
          size: asset.fileSize,
        };

        setDocuments(prev => ({
          ...prev,
          [fieldName]: imageData,
        }));

        const updatedData = {...(reduxFormData || {})};
        updatedData[fieldName] = imageData;
        dispatch(setFormData(updatedData));
      }
    } catch (error) {
      console.log('Image picker error:', error);
    }
  };

  const handleInputChange = (fieldName, value) => {
    const updatedData = {...(reduxFormData || {})};
    updatedData[fieldName] = value;
    dispatch(setFormData(updatedData));

    const field = productDetails?.Fields.find(f => f.FieldName === fieldName);
    if (field) {
      const error = validateField(value, field);
      dispatch(setFormErrors({[fieldName]: error}));
    }
  };

  const getFieldsForSection = section => {
    return (
      productDetails?.Fields.filter(f => f.FieldName.startsWith(section)) || []
    );
  };

  const handleProceed = async () => {
    try {
      if (!proposalId) {
        Toast.error('Proposal ID not found');
        return;
      }

      const textualData = {};
      Object.keys(reduxFormData || {}).forEach(key => {
        const value = reduxFormData[key];
        if (!key.startsWith('documents.') && typeof value === 'string') {
          textualData[key] = value;
        }
      });

      console.log(
        'Updating proposal with data:',
        JSON.stringify({
          Data: textualData,
        }),
      );

      const patchResponse = await generalPatch(
        `/proposals/${proposalId}/data`,
        {
          Data: textualData,
        },
        false,
      );

      console.log('Patch response:', patchResponse);

      const documentFormData = new FormData();
      const documentTypes = [];
      let hasDocuments = false;

      Object.keys(reduxFormData || {}).forEach(key => {
        const value = reduxFormData[key];
        if (
          key.startsWith('documents.') &&
          value &&
          typeof value === 'object' &&
          value.uri
        ) {
          documentFormData.append('Files', {
            uri: value.uri,
            type: value.type,
            name: value.name,
          });
          documentTypes.push(key);
          hasDocuments = true;
          console.log(`Added document ${key}:`, value.name);
        }
      });

      documentTypes.forEach(docType => {
        documentFormData.append('DocumentTypes', docType);
      });

      if (hasDocuments) {
        console.log('Uploading documents for proposal:', proposalId);
        console.log('Document types:', documentTypes);
        const uploadResponse = await generalPost(
          `/proposals/${proposalId}/documents/batch`,
          documentFormData,
          'raw',
        );
        console.log('Upload response:', uploadResponse);
      } else {
        console.log('No documents to upload');
      }

      Toast.success('Data updated successfully');
      navigation.navigate('SurveyAppointment');
    } catch (error) {
      console.error('Error updating proposal:', error);
      Toast.error('Failed to update proposal data');
    }
  };

  const isFormComplete = () => {
    if (!productDetails) return false;

    const requiredFields = productDetails.Fields.filter(
      f =>
        (f.FieldName.startsWith('documents.') ||
          f.FieldName.includes('engineNo') ||
          f.FieldName.includes('chassisNo') ||
          f.FieldName.includes('enginePower')) &&
        f.IsMandatory,
    );

    return requiredFields.every(field => {
      const value = (reduxFormData || {})[field.FieldName];
      const hasError = formErrors?.[field.FieldName];
      return value && !hasError;
    });
  };

  const states = {
    documents,
    formData: reduxFormData || {},
    formErrors: formErrors || {},
    productDetails,
    isFormComplete: isFormComplete(),
    documentFields: getFieldsForSection('documents.'),
    engineFields:
      productDetails?.Fields.filter(
        f =>
          f.FieldName.includes('engineNo') ||
          f.FieldName.includes('chassisNo') ||
          f.FieldName.includes('enginePower'),
      ) || [],
  };

  const actions = {
    handleDocumentUpload,
    handleInputChange,
    handleProceed,
  };

  return {states, actions};
};

export default useDocumentUploadViewModel;
