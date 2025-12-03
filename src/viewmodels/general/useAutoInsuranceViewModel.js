import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {setMotorInsuranceType} from '../../redux/generalSlice';
import useInsuranceFlow from '../../hooks/useInsuranceFlow';
import {INSURANCE_FLOWS} from '../../config/insuranceFlows';

const useAutoInsuranceViewModel = () => {
  const dispatch = useDispatch();
  const {navigateToNextStep} = useInsuranceFlow(INSURANCE_FLOWS.AUTO);
  const [selectedType, setSelectedType] = useState('takaful');

  const handleTypeSelection = type => {
    setSelectedType(type);
  };

  const handleNext = () => {
    const insuranceTypeValue = selectedType === 'conventional' ? 0 : 1;
    dispatch(setMotorInsuranceType(insuranceTypeValue));
    navigateToNextStep();
  };



  const states = {
    selectedType,
  };

  const actions = {
    handleTypeSelection,
    handleNext,
  };

  return {states, actions};
};

export default useAutoInsuranceViewModel;
