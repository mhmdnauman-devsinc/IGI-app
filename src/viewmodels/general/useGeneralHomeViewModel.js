import {useCallback, useState, useEffect} from 'react';
import {useSelector} from 'react-redux';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {generalGet, get, post} from '../../api/fetchHelpers';
import {endpoints, generalAuthEndpoints} from '../../api/config';
import {Toast, getMessage} from '../../api/APIHelpers';

const useGeneralHomeViewModel = () => {
  const navigation = useNavigation();
  const {selectedPolicy} = useSelector(state => state.general);
  const [userData, setUserData] = useState(null);
  const [policies, setPolicies] = useState([]);
  const [apiPolicies, setApiPolicies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTab, setSelectedTab] = useState('General');
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedPolicyName, setSelectedPolicyName] = useState(null);

  const policyOptions = apiPolicies.map(policy => policy.PolicyNumber) || [];
  
  const selectedPolicyData = apiPolicies.find(policy => policy.PolicyNumber === selectedPolicyName);
  
  // Set first policy as default when policies are loaded
  useEffect(() => {
    if (apiPolicies.length > 0 && !selectedPolicyName) {
      setSelectedPolicyName(apiPolicies[0].PolicyNumber);
    }
  }, [apiPolicies, selectedPolicyName]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [selectedPolicy]),
  );

  const formatCnic = (cnic) => {
    if (!cnic || cnic.includes('-')) return cnic;
    return `${cnic.slice(0, 5)}-${cnic.slice(5, 12)}-${cnic.slice(12)}`;
  };

  const fetchPolicies = async (cnic) => {
    if (!cnic) return;
    
    try {
      const formattedCnic = formatCnic(cnic);
      const response = await generalGet(`/Policies/external?Cnic=${formattedCnic}`);
      
      if (response?.success && response?.data) {
        setApiPolicies(response.data);
      }
    } catch (error) {
      console.log('Policies fetch error:', error);
    }
  };

  const loadData = async () => {
    try {
      setLoading(true);

      const res = await generalGet(generalAuthEndpoints.getUserProfile);
      if (res?.success) {
        setUserData(res?.data);
        if (res?.data?.CNIC) {
          await fetchPolicies(res?.data?.CNIC);
        }
      }
    } catch (e) {
      Toast.error(getMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const activePoliciesCount = apiPolicies?.filter(policy => 
    policy?.Status?.includes('100%')
  ).length || 0;

  const handleAutoInsurance = () => {
    navigation.navigate('AutoInsuranceStack', undefined, {});
  };

  const handleCustomerSupport = () => {
    navigation.navigate('GeneralSupport');
  };

  const handleNetworkHospitals = () => {
    navigation.navigate('NetworkHospitals');
  };

  const handleInviteFriend = () => {
    navigation.navigate('InviteFriend');
  };

  return {
    states: {
      loading,
      userName: userData?.FullName
        ? typeof userData?.FullName === 'string'
          ? userData?.FullName?.split(' ')?.[0]?.replace(/,$/, '')?.trim()
          : null
        : null,
      userFullName: userData?.FullName
        ? typeof userData?.FullName === 'string'
          ? userData?.FullName?.trim()
          : null
        : null,
      cnicNumber: userData?.CNIC ?? '--',
      email: userData?.Email ?? '--',
      activePoliciesCount,
      totalPolicies: apiPolicies.length,
      selectedPolicyPremium: selectedPolicyData?.Premium || 0,
      selectedPolicySumInsured: selectedPolicyData?.SumInsured || 0,
      agentName: 'Agent Name',
      contributionAmount: 'PKR 50,000',
      selectedTab,
      onTabChange: setSelectedTab,
      showDropdown,
      setShowDropdown,
      selectedPolicyName,
      setSelectedPolicyName,
      policyOptions,
      handleAutoInsurance,
      handleCustomerSupport,
      handleNetworkHospitals,
      handleInviteFriend,
      apiPolicies,
    },
  };
};

export default useGeneralHomeViewModel;
