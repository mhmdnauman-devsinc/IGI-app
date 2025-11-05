import React from 'react';
import FaqsView from '../../views/FaqsView';
import useFaqsViewModel from '../../viewmodels/useFaqsViewModel';

const Faqs = () => {
  const {states, functions} = useFaqsViewModel();
  const {onPressQuestion} = functions;
  const {data, selectedIndex, loading} = states;
  return (
    <FaqsView
      selectedIndex={selectedIndex}
      onPressQuestion={onPressQuestion}
      loading={loading}
      data={data}
    />
  );
};
export default Faqs;
