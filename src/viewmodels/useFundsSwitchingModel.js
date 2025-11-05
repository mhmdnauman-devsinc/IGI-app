import {useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import {getMessage, Toast} from '../api/APIHelpers';
import {useNavigation} from '@react-navigation/native';

const useFundsSwitchingModel = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({});
  const {user} = useSelector(state => state.auth);
  const [fundsLoading, setFundsLoading] = useState(false);
  const [utilizedFunds, setUtilizedFunds] = useState([]);
  const [availableFunds, setAvailableFunds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState(null);
  const [showTermsCondition, setShowTermCondition] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);
  const handleModalVisibility = boolean => setShowModal(boolean);

  const hanldeValues = (key, value) => {
    if (key == 'basePolicy') {
      fetchPolicyFunds(value);
      setFormData({basePolicy: value, comments: ''});
      return;
    }
    setFormData({...formData, [key]: value});
  };

  const handleTermsModal = value => {
    setShowTermCondition(value);
  };

  const calculatePercentage = () => {
    const sum = utilizedFunds.reduce(
      (total, item) => total + (parseFloat(item?.percentage) || 0),
      0,
    );
    return sum;
  };

  const onPressAddMore = () => {
    const sum = utilizedFunds.reduce(
      (total, item) => total + (parseFloat(item?.percentage) || 0),
      0,
    );
    if (sum < 100) {
      let temp = [...utilizedFunds];
      temp.push({fundName: '', percentage: '0'});
      setUtilizedFunds(temp);
    } else {
      Toast.error('You arleady have 100% Utiliziation of the funds');
    }
  };

  const onPressClose = index => {
    let temp = [...utilizedFunds];
    if (temp?.length > 1) {
      temp.splice(index, 1);
      setUtilizedFunds(temp);
    } else {
      Toast.error('Atleast 1 Fund is required');
    }
  };

  const handleUtilizationValues = (index, key, value) => {
    if (key === 'fundName') {
      let isFundExist = utilizedFunds?.some(fund => fund?.fundName === value);
      if (isFundExist) {
        Toast.error('Fund Already Exist');
        return;
      }
    }
    if (key === 'percentage') {
      const regex = /^[0-9]*\.?[0-9]*$/;
      if (!regex.test(value)) {
        return;
      }
    }
    let temp = [...utilizedFunds];
    temp[index][key] = value;
    setUtilizedFunds(temp);
  };

  const fetchPolicyFunds = async value => {
    try {
      setFundsLoading(true);
      const res = await post(endpoints.funds.getFund, value, false);
      if (res?.data) {
        const cleanedFunds = res?.data?.availableFunds
          .filter(item => typeof item === 'string' && item.trim() !== '')
          .map(item => item.trim());
        setAvailableFunds(cleanedFunds);
        let data = [];
        let length = 0;
        for (let keys in res?.data) {
          if (keys.startsWith('fundCode')) {
            length = length + 1;
          }
        }
        for (let i = 1; i <= length; i++) {
          const fundCode = res?.data?.[`fundCode${i}`];
          const percentage = res?.data?.[`percentage${i}`];
          if (fundCode) {
            data.push({
              companyCode: res?.data?.companyCode,
              productCode: res?.data?.productCode,
              fundName:
                typeof fundCode === 'string' ? fundCode?.trim() : fundCode,
              percentage: parseFloat(percentage)?.toString(),
            });
          }
          console.log(data);
          setUtilizedFunds(data);
        }
      } else {
        setUtilizedFunds([]);
      }
      console.log('Res', res);
    } catch (e) {
    } finally {
      setFundsLoading(false);
    }
  };

  const onPressSubmit = async () => {
    try {
      let apiData = {
        productCode: utilizedFunds[0]?.productCode,
        companyCode: utilizedFunds[0]?.companyCode,
        policyNumber: formData?.basePolicy,
      };
      if (
        formData?.comments &&
        typeof formData?.comments == 'string' &&
        formData?.comments?.trim() !== ''
      ) {
        apiData.comments = formData?.comments;
      }
      if (!isAgreed) {
        throw new Error('Please agree Terms & Conditions');
      }
      utilizedFunds?.forEach((fund, index) => {
        if (!fund?.fundName) {
          throw new Error('Please Select Fund');
        }
        apiData[`fundCode${index + 1}`] = fund?.fundName;
        apiData[`percentage${index + 1}`] = parseFloat(fund?.percentage);
      });
      setLoading(true);
      console.log(apiData);
      let res = await post(endpoints.funds.createFund, apiData, false);
      console.log('RESS', res);
      if (res?.success) {
        setMessage(res?.message);
        handleModalVisibility(true);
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

  const handleCheckBox = value => setIsAgreed(value);

  return {
    states: {
      formData,
      showTermsCondition,
      fundsLoading,
      loading,
      utilizedFunds,
      availableFunds,
      showModal,
      message,
      policies:
        user?.policyList?.length > 0
          ? user?.policyList?.map(policy => ({
              ...policy,
              name: policy?.policyNumber,
            }))
          : [],
    },
    functions: {
      hanldeValues,
      onPressAddMore,
      handleUtilizationValues,
      calculatePercentage,
      onPressClose,
      onPressSubmit,
      handleModalVisibility,
      onPressContinue,
      handleCheckBox,
      handleTermsModal,
    },
  };
};
export default useFundsSwitchingModel;
