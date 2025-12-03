import {useState, useEffect, useCallback} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {setFormData, setFormErrors} from '../redux/generalSlice';
import {validateField} from '../utils/formValidation';
import useInsuranceFlow from './useInsuranceFlow';

const useStandardInsuranceViewModel = (flowConfig, screenConfig = {}) => {
  const dispatch = useDispatch();
  const {navigateToNextStep} = useInsuranceFlow(flowConfig);
  
  const {
    formData: reduxFormData,
    formErrors,
    productDetails,
  } = useSelector(state => state.general);
  
  const {user} = useSelector(state => state.auth);
  
  const {
    fieldsFilter = () => true,
    initialDataMapper = (user) => ({}),
    validationRules = {},
    nextScreenName,
  } = screenConfig;

  // Initialize form data
  useEffect(() => {
    if (productDetails && (!reduxFormData || Object.keys(reduxFormData).length === 0)) {
      const initialData = {};

      productDetails.Fields.forEach(field => {
        initialData[field.FieldName] = '';
      });

      // Apply custom initial data mapping
      const customInitialData = initialDataMapper(user);
      Object.assign(initialData, customInitialData);

      dispatch(setFormData(initialData));
    }
  }, [productDetails, user, dispatch, reduxFormData, initialDataMapper]);

  const handleInputChange = useCallback((fieldName, value) => {
    const updatedData = {...(reduxFormData || {})};
    updatedData[fieldName] = value;
    dispatch(setFormData(updatedData));

    const field = productDetails?.Fields.find(f => f.FieldName === fieldName);
    if (field) {
      const customValidation = validationRules[fieldName];
      const error = customValidation ? customValidation(value, field) : validateField(value, field);
      dispatch(setFormErrors({[fieldName]: error}));
    }
  }, [reduxFormData, productDetails, validationRules, dispatch]);

  const handleNext = useCallback(() => {
    if (nextScreenName) {
      navigateToNextStep();
    }
  }, [navigateToNextStep, nextScreenName]);

  const isFormValid = useCallback(() => {
    if (!productDetails) return false;

    const relevantFields = productDetails.Fields.filter(fieldsFilter);
    const mandatoryFields = relevantFields.filter(f => f.IsMandatory);

    return mandatoryFields.every(field => {
      const value = (reduxFormData || {})[field.FieldName];
      const hasError = formErrors?.[field.FieldName];
      return value && !hasError;
    });
  }, [productDetails, reduxFormData, formErrors, fieldsFilter]);

  const getFieldsForSection = useCallback((section) => {
    const fields = productDetails?.Fields.filter(f => f.FieldName.startsWith(section)) || [];
    return fields.filter(fieldsFilter);
  }, [productDetails, fieldsFilter]);

  return {
    formData: reduxFormData || {},
    formErrors: formErrors || {},
    productDetails,
    isFormValid: isFormValid(),
    handleInputChange,
    handleNext,
    getFieldsForSection,
  };
};

export default useStandardInsuranceViewModel;