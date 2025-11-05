import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {Button, DatePicker, ValuePicker} from '../../components';
import FullScreenLoader from '../../components/FullScreenLoader';

const FiltersView = ({
  loading,
  data,
  onSelectValue,
  selectedDates,
  selectedValue,
  onSelectDate,
  onPressApply,
  onPressClear,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <View style={styles.row}>
          <DatePicker
            value={selectedDates?.from}
            onSelectValue={date => onSelectDate('from', date)}
            placeholder={'Select Start Date'}
            containerStyle={styles.datePicker}
          />
          <DatePicker
            value={selectedDates?.to}
            onSelectValue={date => onSelectDate('to', date)}
            placeholder={'Select End Date'}
            containerStyle={styles.datePicker}
          />
        </View>
        <ValuePicker
          value={selectedValue?.name}
          onPressValue={onSelectValue}
          array={
            data?.length > 0
              ? data?.map(record => ({name: record, value: record}))
              : []
          }
          placeholder={'Select Voucher Type'}
        />
      </View>
      <View style={styles.row}>
        <Button
          onPress={onPressApply}
          name={'APPLY'}
          containerStyle={styles.datePicker}
        />
        <Button
          onPress={onPressClear}
          textStyle={styles.clearText}
          name={'CLEAR'}
          containerStyle={[styles.datePicker, styles.clearButton]}
        />
      </View>
      <FullScreenLoader loading={loading} />
    </View>
  );
};
export default FiltersView;
