import {useState} from 'react';
import {Toast, getMessage} from '../api/APIHelpers';
import {validateEmail, validateEmptyObject} from '../utils';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {useSelector} from 'react-redux';

const useComplainModelView = () => {
  const {selectedPolicy} = useSelector(state => state.general);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiData, setApiData] = useState({
    firstName: {
      label: 'First Name',
      value: '',
    },
    lastName: {
      label: 'Last Name',
      value: '',
    },
    policyNumber: {
      label: 'Policy Number',
      value: selectedPolicy,
    },
    emailAddress: {
      label: 'Email',
      value: '',
    },
    contactNumber: {
      label: 'Contact Number',
      value: '',
    },
    cnicNumber: {
      label: 'CNIC',
      value: '',
    },
    complaintRelatedTo: {
      label: 'Complain Related To',
      value: '',
    },
    complaintDescription: {
      label: 'Complain Description',
      value: '',
    },
  });

  const onChangeValue = (field, value) =>
    setApiData({
      ...apiData,
      [field]: {...apiData[field], value: value},
    });

  const onPressSubmitComplain = async () => {
    try {
      let unRefrenceObject = JSON.parse(JSON.stringify(apiData));
      setLoading(true);
      const data = validateEmptyObject(unRefrenceObject);
      // console.log(data);
      if (!validateEmail(data?.emailAddress)) {
        throw new Error('Please enter a valid email!');
      }
      const res = await post(endpoints.complain.create, data, false);
      if (res?.success) {
        handleModalVisibliy(true);
        let temp = JSON.parse(JSON.stringify(apiData));
        for (let keys in temp) {
          temp[keys] = null;
        }
        setApiData(temp);
      } else {
        Toast.error(res?.message);
      }
    } catch (e) {
      setLoading(false);
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const handleModalVisibliy = boolean => {
    setShowModal(boolean);
  };

  return {
    functions: {
      handleModalVisibliy,
      onChangeValue,
      onPressSubmitComplain,
    },
    states: {
      loading,
      apiData,
      showModal,
    },
  };
};
export default useComplainModelView;
