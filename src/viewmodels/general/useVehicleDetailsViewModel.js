import {useSelector} from 'react-redux';
import useStandardInsuranceViewModel from '../../hooks/useStandardInsuranceViewModel';
import {INSURANCE_FLOWS} from '../../config/insuranceFlows';

const useVehicleDetailsViewModel = () => {
  const {user} = useSelector(state => state.auth);
  
  const screenConfig = {
    fieldsFilter: (field) => {
      return field.FieldName.startsWith('vehicle.') && 
             !field.FieldName.includes('engineNo') && 
             !field.FieldName.includes('chassisNo') && 
             !field.FieldName.includes('enginePower');
    },
    initialDataMapper: (user) => ({
      'owner.name': user?.FullName || '',
      'owner.cnic': user?.CNIC || '',
      'owner.phone': user?.Phone || '',
      'owner.email': user?.Email || '',
      'owner.address': 'Default Address',
    }),
    nextScreenName: 'DocumentUpload',
  };
  
  const standardViewModel = useStandardInsuranceViewModel(INSURANCE_FLOWS.AUTO, screenConfig);


  const states = {
    ...standardViewModel,
    vehicleFields: standardViewModel.getFieldsForSection('vehicle.'),
  };

  const actions = {
    handleInputChange: standardViewModel.handleInputChange,
    handleGetQuote: standardViewModel.handleNext,
  };

  return {states, actions};
};

export default useVehicleDetailsViewModel;
