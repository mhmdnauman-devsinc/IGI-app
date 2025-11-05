import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {
  Button,
  DatePicker,
  InputField,
  InterMedium,
  NoDataView,
  ValuePicker,
} from '../../components';
import {SingleRequestLog} from './components';
import Loader from '../../components/Loader';
import moment from 'moment';
import {formatCurrency} from '../../utils';

const VoucherInfoView = ({
  data,
  loading,
  onEndReached,
  totalSum,
  search,
  setSearch,
  totalCount,
  voucherTypes,
  onSelectValue,
  selectedValue,
  onSelectDate,
  selectedDates,
  onPressResetAll,
}) => {
  const renderItem = ({item, index}) => (
    <SingleRequestLog
      voucherStartDate={
        item?.voucherStartDate
          ? moment(item?.voucherStartDate, 'YYYY-MM-DD').format('DD MMM YYYY')
          : '--'
      }
      voucherExpiryDate={
        item?.voucherExpiryDate
          ? moment(item?.voucherExpiryDate, 'YYYY-MM-DD').format('DD MMM YYYY')
          : '--'
      }
      voucherStatus={item?.voucherStatus}
      voucherValue={'PKR 500'}
      voucherPartnerName={item?.voucherPartnerName}
      voucherDescription={item?.voucherDescription}
      voucherCode={item?.voucherCode}
      key={index}
    />
  );

  const ListFooterComponent = loading && <Loader />;

  return (
    <View style={styles.container}>
      <InputField
        value={search}
        onChangeText={setSearch}
        placeholder="Search here"
        parentContainerStyle={styles.inputContainer}
      />

      <View style={styles.row}>
        <DatePicker
          value={selectedDates?.from}
          onSelectValue={date => onSelectDate('from', date)}
          placeholder={'Select Start Date'}
          containerStyle={styles.datePicker}
          pickerTextStyle={styles.pickerTextStyle}
          iconViewContainerStyle={styles.iconContainer}
        />
        <DatePicker
          value={selectedDates?.to}
          onSelectValue={date => onSelectDate('to', date)}
          placeholder={'Select End Date'}
          containerStyle={styles.datePicker}
          pickerTextStyle={styles.pickerTextStyle}
          iconViewContainerStyle={styles.iconContainer}
        />
      </View>

      <ValuePicker
        value={selectedValue?.name}
        onPressValue={obj => {
          onSelectValue(obj);
          setSearch(obj?.name);
        }}
        array={
          voucherTypes?.length > 0
            ? voucherTypes?.map(record => ({name: record, value: record}))
            : []
        }
        placeholder={'Select Voucher Type'}
      />
      {data?.length > 0 && (
        <InterMedium
          style={styles.totalSum}
          name={`Total Voucher Amount: ${formatCurrency(parseFloat(totalSum))}`}
        />
      )}
      {data?.length > 0 && (
        <InterMedium
          style={styles.totalSum}
          name={`Total Voucher Count:${totalCount} `}
        />
      )}

      {(search ||
        selectedDates?.from ||
        selectedDates?.to ||
        selectedValue) && (
        <Button
          onPress={onPressResetAll}
          containerStyle={styles.resetButton}
          name={'Reset All'}
        />
      )}
      <FlatList
        showsVerticalScrollIndicator={false}
        key={'serviceRequest'}
        ListEmptyComponent={!loading && NoDataView}
        keyExtractor={(item, index) => index.toString()}
        ListFooterComponent={ListFooterComponent}
        renderItem={renderItem}
        contentContainerStyle={styles.paddingView}
        data={data}
        onEndReachedThreshold={0.1}
        onEndReached={onEndReached}
      />
    </View>
  );
};

export default VoucherInfoView;
