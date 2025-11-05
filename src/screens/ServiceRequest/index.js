import React from 'react';
import ServiceRequestView from '../../views/ServiceRequestView';
import useServieRequestViewModel from '../../viewmodels/useServiceRequesViewModel';

const ServiceRequest = ({route}) => {
  const {states, functions} = useServieRequestViewModel({route});
  const {
    data,
    formData,
    showModal,
    message,
    showTwoButtonModal,
    selectedSr,
    imageObject,
    showPreviewModal,
    imageLoading,
    loading,
    selecetdBene,
    value,
    selectedPolicy,
    scrollRef,
    getSrLoading,
  } = states;
  const {
    onSelectValue,
    handleModalVisibility,
    onPressSubmitRequest,
    handleTwoButtonModalVisiblity,
    onPressYes,
    onPressTerms,
    onChangeValue,
    promptImageOrCamera,
    onPressClose,
    onSelectImage,
    onPressRadioButton,
    onSelectBene,
    onPressContinue,
    onPressFieldButton,
  } = functions;
  return (
    <ServiceRequestView
      formData={formData}
      onSelectValue={onSelectValue}
      data={data}
      showModal={showModal}
      message={message}
      showTwoButtonModal={showTwoButtonModal}
      onPressSubmitRequest={onPressSubmitRequest}
      handleModalVisibility={handleModalVisibility}
      onPressYes={onPressYes}
      onPressTerms={onPressTerms}
      selectedSr={selectedSr}
      onChangeValue={onChangeValue}
      promptImageOrCamera={promptImageOrCamera}
      onPressFieldButton={onPressFieldButton}
      imageObject={imageObject}
      showPreviewModal={showPreviewModal}
      handleTwoButtonModalVisiblity={handleTwoButtonModalVisiblity}
      onPressClose={onPressClose}
      onSelectImage={onSelectImage}
      imageLoading={imageLoading}
      loading={loading}
      onSelectBene={onSelectBene}
      selecetdBene={selecetdBene}
      value={value}
      onPressRadioButton={onPressRadioButton}
      selectedPolicy={selectedPolicy}
      onPressContinue={onPressContinue}
      scrollRef={scrollRef}
      getSrLoading={getSrLoading}
    />
  );
};
export default ServiceRequest;
