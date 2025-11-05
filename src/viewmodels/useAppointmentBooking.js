import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {Toast, getMessage} from '../api/APIHelpers';
import {useSelector} from 'react-redux';

const useAppointmentBooking = () => {
  const {selectedPolicy} = useSelector(state => state.general);
  const navigation = useNavigation();
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiData, setApiData] = useState({
    appointmentMode: null,
    appointmentPurpose: null,
  });
  const data = [
    {value: 1, name: 'Call'},
    {value: 2, name: 'On-Premises'},
  ];
  const handleModalVisibility = boolean => setShowModal(boolean);
  const onSetValue = (field, value) => {
    setApiData({
      ...apiData,
      [field]: value,
    });
  };

  const onPressBook = async () => {
    try {
      if (!apiData?.appointmentMode) {
        throw new Error('Select Appointment Mode');
      }
      if (!apiData?.appointmentPurpose) {
        throw new Error('Enter Appointment Purpose');
      }
      let _apiData = JSON.parse(JSON.stringify(apiData));
      _apiData.appointmentMode = apiData?.appointmentMode?.value;
      _apiData.policyNumber = selectedPolicy;
      setLoading(true);
      let res = await post(endpoints.appointment.create, _apiData, false);
      if (res?.success) {
        setApiData({
          ...apiData,
          appointmentMode: null,
          appointmentPurpose: null,
        });
        handleModalVisibility(true);
      } else {
        Toast.error(res?.message);
      }
      setLoading(false);
    } catch (e) {
      Toast.error(getMessage(e));
      setLoading(false);
    }
  };
  const onPressContinue = () => navigation.goBack();

  return {
    states: {
      apiData,
      data,
      showModal,
      loading,
    },
    functions: {
      onSetValue,
      onPressContinue,
      handleModalVisibility,
      onPressBook,
    },
  };
};

export default useAppointmentBooking;
