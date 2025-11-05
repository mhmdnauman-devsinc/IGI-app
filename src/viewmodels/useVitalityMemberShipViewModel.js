import {useState} from 'react';
import {images} from '../assets';
import {Toast, getMessage} from '../api/APIHelpers';
import {endpoints} from '../api/config';
import {post} from '../api/fetchHelpers';

const useVitalityMemberShipViewModel = ({route}) => {
  const {data: apiData} = route?.params || {};
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const handleModalVisibility = boolean => setShowModal(boolean);

  const onPressApplyMemberShip = async () => {
    try {
      setLoading(true);
      const res = await post(
        endpoints.serviceRequest.vitalityRequest,
        apiData,
        false,
      );
      if (res?.success) {
        setMessage(`${res?.message} has been submitted successfully!`);
        handleModalVisibility(true);
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const data = [
    {id: 1, image: images.v1, heading: 'Track your health'},
    {id: 2, image: images.v2, heading: 'Earn Vitality points'},
    {
      id: 3,
      image: images.v3,
      heading: 'Enjoy weekly, monthly, and\nannual rewards. ',
    },
  ];
  return {
    states: {
      showModal,
      data,
      message,
      loading,
    },
    functions: {handleModalVisibility, onPressApplyMemberShip},
  };
};

export default useVitalityMemberShipViewModel;
