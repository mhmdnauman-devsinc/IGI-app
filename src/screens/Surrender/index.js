import React from 'react';
import SurrenderView from '../../views/SurrenderView';
import useSurrenderViewModel from '../../viewmodels/useSurrenderViewModel';

const Surrender = () => {
  const {functions, states} = useSurrenderViewModel();
  const {
    onPressCheckBox,
    handleChange,
    handleModalVisibliy,
    onChangeValue,
    onPressClose,
    onPressProceed,
    promptImageOrCamera,
    onSelectImage,
  } = functions;
  const {
    agreed,
    data,
    form,
    showModal,
    apiData,
    imageLoading,
    loading,
    imageObject,
    showPreviewModal,
    declaration,
    disclaimer,
  } = states;

  return (
    <SurrenderView
      data={data}
      agreed={agreed}
      form={form}
      onPressCheckBox={onPressCheckBox}
      handleChange={handleChange}
      onChangeValue={onChangeValue}
      showModal={showModal}
      apiData={apiData}
      promptImageOrCamera={promptImageOrCamera}
      handleModalVisibliy={handleModalVisibliy}
      imageLoading={imageLoading}
      loading={loading}
      showPreviewModal={showPreviewModal}
      onPressClose={onPressClose}
      onPressProceed={onPressProceed}
      onSelectImage={onSelectImage}
      imageObject={imageObject}
      declaration={declaration}
      disclaimer={disclaimer}
    />
  );
};
export default Surrender;
