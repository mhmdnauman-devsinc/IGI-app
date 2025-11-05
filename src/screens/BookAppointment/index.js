import React from 'react';
import BookAppointmentView from '../../views/BookAppointmentView';
import useAppointmentBooking from '../../viewmodels/useAppointmentBooking';

const BookAppointment = () => {
  const {states, functions} = useAppointmentBooking();
  const {data, showModal, apiData, loading} = states;
  const {onSetValue, handleModalVisibility, onPressContinue, onPressBook} =
    functions;
  return (
    <BookAppointmentView
      onSetValue={onSetValue}
      handleModalVisibility={handleModalVisibility}
      onPressContinue={onPressContinue}
      showModal={showModal}
      data={data}
      apiData={apiData}
      loading={loading}
      onPressBook={onPressBook}
    />
  );
};
export default BookAppointment;
