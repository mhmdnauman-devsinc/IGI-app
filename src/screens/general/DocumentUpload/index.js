import React from 'react';
import DocumentUploadView from '../../../views/general/DocumentUploadView';
import useDocumentUploadViewModel from '../../../viewmodels/general/useDocumentUploadViewModel';

const DocumentUpload = () => {
  const {states, actions} = useDocumentUploadViewModel();
  return <DocumentUploadView {...states} {...actions} />;
};

export default DocumentUpload;