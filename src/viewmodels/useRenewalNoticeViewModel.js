import {useState} from 'react';

const useRenewalNoticeViewModel = () => {
  const [showModal, setShowModal] = useState(false);
  const [formValues, setFormValues] = useState({
    serviceRequest: '',
    date: '',
  });
  const data = [
    {id: 1, name: 'Vitality membership request'},
    {id: 2, name: 'Policy Status Request'},
    {id: 3, name: 'Name Change Request'},
    {id: 4, name: 'Email Update Request'},
    {id: 5, name: 'Mobile Number Update Request '},
    {id: 6, name: 'Address Update Request'},
    {id: 7, name: 'Beneficiary Add Request'},
    {id: 8, name: 'Beneficiary Update Request'},
    {id: 9, name: 'Beneficiary Delete Request'},
    {id: 10, name: 'Loan Request'},
    {id: 11, name: 'Mode Change Request'},
    {id: 12, name: 'Term Change Request'},
    {id: 13, name: 'Projection Request'},
    {id: 14, name: 'Renewal Notice Request'},
    {id: 15, name: 'Premium Payment Receipt  Request'},
    {id: 16, name: 'Policy Statement Request'},
    {id: 17, name: 'Duplicate Policy Documents Request'},
  ];

  const datesData = [
    {id: 1, name: 'All'},
    {id: 2, name: '01-Jan-2024'},
    {id: 3, name: '10-Dec-2023'},
    {id: 4, name: '10-Nov-2023'},
  ];
  const handleModalVisibility = boolean => setShowModal(boolean);
  const onSetValue = (field, name) => {
    setFormValues({...formValues, [field]: name});
  };
  return {
    states: {
      formValues,
      data,
      showModal,
      datesData,
    },
    functions: {
      onSetValue,
      handleModalVisibility,
    },
  };
};

export default useRenewalNoticeViewModel;
