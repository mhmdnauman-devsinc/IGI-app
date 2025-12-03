import {useState, useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useSelector, useDispatch} from 'react-redux';
import {generalGet, generalPost} from '../../api/fetchHelpers';
import {
  setSelectedProduct,
  setProposalId,
  setProductDetails,
  setFormData,
} from '../../redux/generalSlice';
import {Toast} from '../../api/APIHelpers';

const useInsurancePlansViewModel = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {motorInsuranceType, formData} = useSelector(state => state.general);
  const {user} = useSelector(state => state.auth);
  const [products, setProducts] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [discountCode, setDiscountCode] = useState('');
  const [carTracker, setCarTracker] = useState(false);
  const [trackerCompany, setTrackerCompany] = useState('');
  const [sumInsured, setSumInsured] = useState('');
  const [loading, setLoading] = useState(false);
  const [productDetails, setProductDetailsState] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (selectedPlan) {
      fetchProductDetails();
    }
  }, [selectedPlan]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await generalGet('/Products', {
        ProductType: 0,
        InsuranceModel: motorInsuranceType,
      });
      if (response?.success) {
        console.log('response', response);
        setProducts(response.data);
        if (response.data.length > 0) {
          setSelectedPlan(response.data[0].ProductId);
        }
      }
    } catch (error) {
      Toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handlePlanSelection = productId => {
    setSelectedPlan(productId);
    const product = products.find(p => p.ProductId === productId);
    dispatch(setSelectedProduct(product));
  };

  const handleDiscountCode = code => {
    setDiscountCode(code);
  };

  const handleCarTrackerToggle = () => {
    setCarTracker(!carTracker);
    if (!carTracker) {
      setTrackerCompany('');
    }
  };

  const handleTrackerCompanyChange = (company) => {
    setTrackerCompany(company);
    const updatedData = {...(formData || {})};
    updatedData['tracker.company'] = company;
    dispatch(setFormData(updatedData));
  };

  const handleSumInsuredChange = (value) => {
    setSumInsured(value);
    const updatedData = {...(formData || {})};
    updatedData['sumInsured'] = value;
    dispatch(setFormData(updatedData));
  };

  const fetchProductDetails = async () => {
    try {
      const response = await generalGet(`/Products/${selectedPlan}/details`);
      if (response?.success) {
        dispatch(setProductDetails(response.data));
        setProductDetailsState(response.data);
      }
    } catch (error) {
      Toast.error('Failed to fetch product details');
    }
  };

  const getTrackerCompanyOptions = () => {
    const trackerField = productDetails?.Fields?.find(f => f.FieldName === 'tracker.company');
    return trackerField?.DropdownOptions || [];
  };

  const calculateEstimatedPremium = () => {
    const selectedPlanData = products.find(p => p.ProductId === selectedPlan);
    const basePremium = selectedPlanData?.BasePremium || 0;
    const trackerCost = carTracker ? 7000 : 0;
    return basePremium + trackerCost;
  };

  const handleContinue = async () => {
    if (!sumInsured) {
      Toast.error('Please enter sum insured amount');
      return;
    }
    
    try {
      setLoading(true);
      console.log(user);
      const response = await generalPost(
        '/proposals',
        {
          CustomerId: user?.CustomerId || user?.userId || 15,
          ProductId: selectedPlan,
        },
        false,
      );
      if (response?.success) {
        dispatch(setProposalId(response.data?.ProposalId));
        await fetchProductDetails();
        navigation.navigate('VehicleDetails');
      } else {
        Toast.error('Failed to create proposal');
      }
    } catch (error) {
      Toast.error('Failed to create proposal');
    } finally {
      setLoading(false);
    }
  };

  const states = {
    products,
    selectedPlan,
    discountCode,
    carTracker,
    trackerCompany,
    sumInsured,
    loading,
    trackerCompanyOptions: getTrackerCompanyOptions(),
    estimatedPremium: calculateEstimatedPremium(),
  };

  const actions = {
    handlePlanSelection,
    handleDiscountCode,
    handleCarTrackerToggle,
    handleTrackerCompanyChange,
    handleSumInsuredChange,
    handleContinue,
  };

  return {states, actions};
};

export default useInsurancePlansViewModel;
