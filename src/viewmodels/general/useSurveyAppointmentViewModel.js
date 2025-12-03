import {useState, useMemo} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {generalPost} from '../../api/fetchHelpers';
import {Toast} from '../../api/APIHelpers';
import moment from 'moment';

const useSurveyAppointmentViewModel = () => {
  const navigation = useNavigation();
  const {proposalId} = useSelector(state => state.general);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [surveyLocation, setSurveyLocation] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDateChange = (date) => {
    setAppointmentDate(date);
  };

  const handleLocationChange = (location) => {
    setSurveyLocation(location);
  };

  const handleSubmit = async () => {
    if (!proposalId) {
      Toast.error('Proposal ID not found');
      return;
    }

    if (!appointmentDate || !surveyLocation) {
      Toast.error('Please fill all required fields');
      return;
    }

    try {
      setIsSubmitting(true);
      
      const scheduledDateTime = moment(appointmentDate, 'DD-MM-YYYY').toISOString();
      
      const response = await generalPost(
        `/proposals/${proposalId}/surveys`,
        {
          Location: surveyLocation,
          ScheduledDateTime: scheduledDateTime,
        },
        false,
      );

      console.log('Survey response:', response);
      Toast.success('Survey appointment scheduled successfully');
      navigation.navigate('CoverNoteSuccess');
    } catch (error) {
      console.error('Error scheduling survey:', error);
      Toast.error('Failed to schedule survey appointment');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = useMemo(() => {
    return appointmentDate && surveyLocation && !isSubmitting;
  }, [appointmentDate, surveyLocation, isSubmitting]);

  const states = {
    appointmentDate,
    surveyLocation,
    isFormValid,
    isSubmitting,
  };

  const actions = {
    handleDateChange,
    handleLocationChange,
    handleSubmit,
  };

  return {states, actions};
};

export default useSurveyAppointmentViewModel;