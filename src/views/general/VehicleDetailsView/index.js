import React from 'react';
import {BaseInsuranceScreen} from '../../../components';
import DynamicFormField from '../../../components/DynamicFormField';
import {INSURANCE_FLOWS} from '../../../config/insuranceFlows';
import styles from './styles';

const VehicleDetailsView = ({
  formData,
  formErrors,
  vehicleFields,
  isFormValid,
  handleInputChange,
  handleGetQuote,
}) => {
  return (
    <BaseInsuranceScreen
      flowConfig={INSURANCE_FLOWS.AUTO}
      onButtonPress={handleGetQuote}
      isButtonDisabled={!isFormValid}>
      
      {vehicleFields?.map(field => (
        <DynamicFormField
          key={field.FieldName}
          field={field}
          formData={formData}
          formErrors={formErrors}
          onValueChange={handleInputChange}
        />
      ))}
    </BaseInsuranceScreen>
  );
};

export default VehicleDetailsView;
