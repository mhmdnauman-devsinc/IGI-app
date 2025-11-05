import {useCallback, useMemo, useState} from 'react';
import {post} from '../api/fetchHelpers';
import {endpoints} from '../api/config';
import PlanSelection from '../views/PurchaseNewPolicyView/components/PlanSelection';
import {
  OwnerInfo,
  SummaryOverview,
} from '../views/PurchaseNewPolicyView/components';
import {Toast} from '../api/APIHelpers';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';

const usePurchasePoilicyViewModel = ({navigation}) => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [seletedPolicy, setSelectedPolicy] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [ownerDetails, setOwnerDetails] = useState({
    employmentStatus: 'Salaried Person',
    netSalary: 0,
    fullName: user ? user?.firstName : '',
    age: 0,
    phoneNumber: user?.mobileNo ? user?.mobileNo : '',
    emailAddress: user?.email ? user?.email : '',
    city: user?.city ? user?.city : '',
    province: user?.province ? user?.province : '',
    address: '',
  });

  const policyType = useMemo(() => {
    return [
      {name: 'Takaful', value: 1},
      {name: 'Conventional', value: 2},
    ];
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        resetStates();
      };
    }, []),
  );

  const resetStates = () => {
    setOwnerDetails({...ownerDetails, netSalary: 0, age: 0, address: ''});
    setSelectedPlan(null);
    setCurrentStep(0);
    setSelectedPolicy(null);
  };

  const onPressBack = () => setCurrentStep(currentStep - 1);

  const onCloseModal = () => setShowSuccessModal(false);

  const onChangeText = (key, value) =>
    setOwnerDetails({...ownerDetails, [key]: value});

  const getPlans = async _policyType => {
    try {
      setLoading(true);
      const res = await post(endpoints.plans.getPlans, _policyType, false);
      let planData = JSON.parse(res?.data);
      if (planData?.length > 0) {
        setData(planData?.map(record => ({...record, name: record?.PlanName})));
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  const onPressButton = async () => {
    try {
      if (currentStep === 1) {
        if (!ownerDetails?.netSalary) {
          throw new Error('Please enter your Annual Income');
        }
        if (/[a-zA-Z]/.test(ownerDetails?.netSalary)) {
          throw new Error('Salary must be a valid number without letters');
        }
        if (!ownerDetails?.fullName) {
          throw new Error('Please enter your full name');
        }
        const namePattern = /^[a-zA-Z ]{1,100}$/;
        if (!namePattern.test(ownerDetails?.fullName)) {
          throw new Error(
            'Invalid full name: only letters and spaces are allowed, and max length is 100.',
          );
        }
        if (!ownerDetails?.age) {
          throw new Error('Please enter age');
        }
        if (
          parseFloat(ownerDetails?.age) < 18 ||
          parseFloat(ownerDetails?.age) > 100
        ) {
          throw new Error('Provide age between 18 to 100');
        }
        if (!ownerDetails?.phoneNumber) {
          throw new Error('Please enter Phone Number');
        }
        const phoneRegex = /^03\d{9}$/;
        if (!phoneRegex.test(ownerDetails?.phoneNumber)) {
          throw new Error('Invalid phone number. Format must be 03001234567');
        }
        const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
        if (!ownerDetails?.emailAddress) {
          throw new Error('Please enter Email Address');
        }

        if (!emailRegex.test(ownerDetails?.emailAddress)) {
          throw new Error('Invalid email address.');
        }
        if (!ownerDetails?.city) {
          throw new Error('Please enter City');
        }
        if (!ownerDetails?.province) {
          throw new Error('Please enter Province');
        }
        if (!ownerDetails?.address) {
          throw new Error('Please enter Address');
        }
      }
      if (currentStep === 2) {
        let apiData = {
          planPurchaseId: selectedPlan?.Id,
          planOwner: {
            employmentStatus:
              ownerDetails?.employmentStatus === 'Salaried Person' ? 1 : 2,
            netSalary: ownerDetails?.netSalary,
            fullName: ownerDetails?.fullName?.trim(),
            age: ownerDetails?.age?.trim(),
            phoneNumber: ownerDetails?.phoneNumber?.trim(),
            emailAddress: ownerDetails?.emailAddress?.trim(),
            city: ownerDetails?.city?.trim(),
            province: ownerDetails?.province?.trim(),
            address: ownerDetails?.address?.trim(),
          },
        };
        setCreateLoading(true);

        let res = await post(endpoints.plans.purchasePlan, apiData, false);
        if (res?.success) {
          setShowSuccessModal(true);
        }
        return;
      }
      setCurrentStep(currentStep + 1);
    } catch (e) {
      console.log('Error', e);
      let message = typeof e === 'string' ? e : e?.message;
      Toast.error(message || 'An error occurred');
    } finally {
      setCreateLoading(false);
    }
  };

  const onPressContinue = async () => {
    if (user) {
      resetStates();
    } else {
      navigation.navigate('Login');
    }
  };
  const onSelectValue = (key, value) => {
    if (key === 'policyType') {
      getPlans(value?.value);
      setSelectedPolicy(value);
    } else {
      setSelectedPlan(value);
    }
  };

  const steps = [
    {
      name: 'Plan\nSelection',
      component: PlanSelection,
      props: {
        plans: data,
        policyType,
        onSelectValue,
        onPressButton,
        seletedPolicy,
        selectedPlan,
      },
    },
    {
      name: 'Owner\nDetails',
      component: OwnerInfo,
      props: {
        ownerDetails,
        onChangeText,
        onPressBack,
        onPressButton,
      },
    },
    {
      name: 'Summary\nOverview',
      component: SummaryOverview,
      props: {
        ownerDetails,
        selectedPlan,
        onPressBack,
        onPressButton,
        createLoading,
      },
    },
  ];
  return {
    states: {
      loading,
      data,
      policyType,
      seletedPolicy,
      selectedPlan,
      steps,
      currentStep,
      showSuccessModal,
    },
    functions: {
      onSelectValue,
      setSelectedPlan,
      onPressButton,
      onCloseModal,
      onPressContinue,
      onPressBack,
    },
  };
};

export default usePurchasePoilicyViewModel;
