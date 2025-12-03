import React from 'react';
import SurveyAppointmentView from '../../../views/general/SurveyAppointmentView';
import useSurveyAppointmentViewModel from '../../../viewmodels/general/useSurveyAppointmentViewModel';

const SurveyAppointment = () => {
  const {states, actions} = useSurveyAppointmentViewModel();
  return <SurveyAppointmentView {...states} {...actions} />;
};

export default SurveyAppointment;