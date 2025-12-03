import {useState, useMemo, useEffect} from 'react';
import {useSelector} from 'react-redux';
import {generalGet} from '../../api/fetchHelpers';
import {Toast, getMessage} from '../../api/APIHelpers';

const usePoliciesViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [apiPolicies, setApiPolicies] = useState([]);
  const {user} = useSelector(state => state.auth);

  const mapApiDataToPolicies = apiData => {
    return apiData.map((policy, index) => {
      const getIconAndBg = productName => {
        const name = productName?.toLowerCase();
        if (name?.includes('motor')) return {icon: 'car', iconBg: '#EAF2FA'};
        if (name?.includes('travel')) return {icon: 'plane', iconBg: '#EAF2FA'};
        if (name?.includes('health'))
          return {icon: 'shield', iconBg: '#EAF2FA'};
        return {icon: 'shield', iconBg: '#EAF2FA'};
      };

      const {icon, iconBg} = getIconAndBg(policy.ProductName);
      const effectiveDate = new Date(policy.EffectiveDate).toLocaleDateString(
        'en-GB',
      );
      const expiryDate = new Date(policy.ExpiryDate).toLocaleDateString(
        'en-GB',
      );

      return {
        id: index + 1,
        type: policy.ProductName || 'Insurance',
        policyNumber: policy.PolicyNumber,
        status: policy.Status?.includes('100%') ? 'Active' : 'Pending',
        statusColor: policy.Status?.includes('100%') ? '#4CAF50' : '#FFA500',
        icon,
        iconBg,
        coveragePeriod: `${effectiveDate} - ${expiryDate}`,
        premiumAmount: `PKR ${policy.Premium?.toLocaleString()} / year`,
        renewalDate: `Renews on ${expiryDate}`,
        sumInsured: policy.SumInsured,
        sourceSystem: policy.SourceSystem,
      };
    });
  };

  const fetchPolicies = async () => {
    if (!user?.CNIC && !user?.cnic) return;

    try {
      setLoading(true);
      const response = await generalGet(
        `/Policies/external?Cnic=${user.CNIC || user?.cnic}`,
      );
      if (response?.success && response?.data) {
        setApiPolicies(response.data);
      }
    } catch (error) {
      Toast.error(getMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, [user?.CNIC]);

  const policiesData = useMemo(() => {
    return mapApiDataToPolicies(apiPolicies);
  }, [apiPolicies]);

  const summaryData = useMemo(() => {
    const totalPremium = apiPolicies.reduce(
      (sum, policy) => sum + (policy.Premium || 0),
      0,
    );
    const nextRenewal =
      apiPolicies.length > 0
        ? new Date(
            Math.min(...apiPolicies.map(p => new Date(p.ExpiryDate))),
          ).toLocaleDateString('en-GB')
        : 'N/A';

    return {
      totalPolicies: policiesData.length,
      totalPremiumsPaid: `PKR ${totalPremium.toLocaleString()}`,
      nextRenewal,
    };
  }, [policiesData, apiPolicies]);

  const handleViewDetails = policy => {
    setSelectedPolicy(policy);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedPolicy(null);
  };

  return {
    states: {
      loading,
      policiesData,
      summaryData,
      selectedPolicy,
      modalVisible,
    },
    actions: {
      handleViewDetails,
      handleCloseModal,
    },
  };
};

export default usePoliciesViewModel;
