import React from 'react';
import VoucherInfoView from '../../views/VoucherInfoView';
import useVoucherInfoViewModel from '../../viewmodels/useVoucherInfoViewModel';

const VoucherInfo = ({navigation}) => {
  const {states, functions} = useVoucherInfoViewModel({
    navigation,
  });
  const {
    data,
    loading,
    totalSum,
    search,
    totalCount,
    voucherTypes,
    selectedValue,
    selectedDates,
  } = states;
  const {
    onEndReached,
    setSearch,
    onSelectValue,
    onSelectDate,
    onPressResetAll,
  } = functions;
  return (
    <VoucherInfoView
      data={data}
      loading={loading}
      totalSum={totalSum}
      search={search}
      totalCount={totalCount}
      voucherTypes={voucherTypes}
      selectedValue={selectedValue}
      selectedDates={selectedDates}
      onEndReached={onEndReached}
      setSearch={setSearch}
      onSelectValue={onSelectValue}
      onPressResetAll={onPressResetAll}
      onSelectDate={onSelectDate}
    />
  );
};

export default VoucherInfo;
