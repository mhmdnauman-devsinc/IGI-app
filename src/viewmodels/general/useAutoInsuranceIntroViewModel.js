import {useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useSelector, useDispatch} from 'react-redux';
import {generalGet} from '../../api/fetchHelpers';
import {setProductDetails} from '../../redux/generalSlice';
import {Toast} from '../../api/APIHelpers';

const useAutoInsuranceIntroViewModel = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {selectedProduct, productDetails} = useSelector(state => state.general);

  useEffect(() => {
    if (selectedProduct && !productDetails) {
      fetchProductDetails();
    }
  }, [selectedProduct]);

  const fetchProductDetails = async () => {
    try {
      const response = await generalGet(
        `/Products/${selectedProduct.ProductId}/details`,
      );
      if (response?.success) {
        dispatch(setProductDetails(response.data));
      }
    } catch (error) {
      Toast.error('Failed to fetch product details');
    }
  };

  const handleStartQuote = () => {
    navigation.navigate('InsurancePlans');
  };

  const handleEnterReference = () => {
    // Handle reference number entry
  };

  const states = {
    productDetails,
  };

  const actions = {
    handleStartQuote,
    handleEnterReference,
  };

  return {states, actions};
};

export default useAutoInsuranceIntroViewModel;
