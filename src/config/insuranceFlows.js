import {icons} from '../assets';
import {resetMotorInsuranceFlow} from '../redux/generalSlice';

export const INSURANCE_FLOWS = {
  AUTO: {
    flowType: 'AUTO',
    title: 'Motor Insurance',
    icon: icons.generalCar,
    resetAction: resetMotorInsuranceFlow,
    steps: [
      {
        screenName: 'AutoInsurance',
        stepTitle: 'Select Type',
        isRequired: true,
      },
      {
        screenName: 'AutoInsuranceIntro',
        stepTitle: 'Introduction',
        isRequired: true,
      },
      {
        screenName: 'InsurancePlans',
        stepTitle: 'Select Plan',
        isRequired: true,
      },
      {
        screenName: 'VehicleDetails',
        stepTitle: 'Vehicle Details',
        isRequired: true,
      },
      {
        screenName: 'DocumentUpload',
        stepTitle: 'Documents',
        isRequired: true,
      },
      {
        screenName: 'SurveyAppointment',
        stepTitle: 'Survey',
        isRequired: true,
      },
      {
        screenName: 'CoverNoteSuccess',
        stepTitle: 'Complete',
        isRequired: false,
      },
    ],
  },
  TRAVEL: {
    flowType: 'TRAVEL',
    title: 'Travel Insurance',
    icon: icons.plane,
    resetAction: null, // Will be created when travel flow is implemented
    steps: [
      {
        screenName: 'TravelInsurance',
        stepTitle: 'Select Type',
        isRequired: true,
      },
      {
        screenName: 'TravelDetails',
        stepTitle: 'Travel Details',
        isRequired: true,
      },
      {
        screenName: 'TravelPlans',
        stepTitle: 'Select Plan',
        isRequired: true,
      },
      {
        screenName: 'TravelDocuments',
        stepTitle: 'Documents',
        isRequired: true,
      },
      {
        screenName: 'TravelSuccess',
        stepTitle: 'Complete',
        isRequired: false,
      },
    ],
  },
  HEALTH: {
    flowType: 'HEALTH',
    title: 'Health Insurance',
    icon: icons.shield,
    resetAction: null, // Will be created when health flow is implemented
    steps: [
      {
        screenName: 'HealthInsurance',
        stepTitle: 'Select Type',
        isRequired: true,
      },
      {
        screenName: 'HealthDetails',
        stepTitle: 'Health Details',
        isRequired: true,
      },
      {
        screenName: 'HealthPlans',
        stepTitle: 'Select Plan',
        isRequired: true,
      },
      {
        screenName: 'HealthDocuments',
        stepTitle: 'Documents',
        isRequired: true,
      },
      {
        screenName: 'HealthSuccess',
        stepTitle: 'Complete',
        isRequired: false,
      },
    ],
  },
};