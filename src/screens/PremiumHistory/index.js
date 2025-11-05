import React from 'react';
import PremiumHistoryView from '../../views/PremiumHistoryView';
import usePremiumHistoryModelView from '../../viewmodels/usePremiumHistoryModelView';

const PremiumHistory = ({navigation}) => {
  const {states, functions} = usePremiumHistoryModelView({navigation});
  const {
    boxes,
    data,
    pagination,
    details,
    loading,
    perPageOptions,
    dropDownFor,
    page,
    showDropDownModal,
    perPage,
    selectedPolicyObject,
  } = states;
  const {onSelectValue, onPressIncDec, onSelectType} = functions;
  return (
    <PremiumHistoryView
      onSelectValue={onSelectValue}
      boxes={boxes}
      data={data}
      details={details}
      pagination={pagination}
      loading={loading}
      onPressIncDec={onPressIncDec}
      onSelectType={onSelectType}
      dropDownFor={dropDownFor}
      page={page}
      perPage={perPage}
      perPageOptions={perPageOptions}
      showDropDownModal={showDropDownModal}
      selectedPolicyObject={selectedPolicyObject}
    />
  );
};
export default PremiumHistory;
