import React from 'react';
import FiltersView from '../../views/FiltersView';
import useFilterViewModel from '../../viewmodels/useFilterViewModel';

const Filters = ({navigation, route}) => {
  const {states, functions} = useFilterViewModel({navigation, route});
  const {loading, data, selectedValue, selectedDates} = states;
  const {onSelectValue, onSelectDate, onPressApply, onPressClear} = functions;
  return (
    <FiltersView
      selectedValue={selectedValue}
      selectedDates={selectedDates}
      onSelectValue={onSelectValue}
      onSelectDate={onSelectDate}
      onPressApply={onPressApply}
      onPressClear={onPressClear}
      data={data}
      loading={loading}
    />
  );
};

export default Filters;
