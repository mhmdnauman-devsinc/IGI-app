import React from 'react';
import ProductDetailsView from '../../views/ProductDetailsView';
import useProductDetails from '../../viewmodels/useProductDetails';

const ProductDetails = () => {
  const {states, functions} = useProductDetails();
  const {data, colors, loading, openLoading, selectedPolicyObject} = states;
  const {openPdf} = functions;
  return (
    <ProductDetailsView
      openPdf={openPdf}
      loading={loading}
      colors={colors}
      data={data}
      selectedPolicyObject={selectedPolicyObject}
      openLoading={openLoading}
    />
  );
};
export default ProductDetails;
