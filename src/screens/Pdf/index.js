import React from 'react';
import PdfView from '../../views/PdfView';

const Pdf = ({route}) => {
  const {data, type} = route?.params || {};
  return <PdfView type={type} data={data} />;
};
export default Pdf;
