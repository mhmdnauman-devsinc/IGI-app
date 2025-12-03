import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  requestTypes: [],
  selectedPolicy: null,
  selectedPolicyObject: null,
  isIntro: true,
  unreadNotification: 0,
  settings: null,
  motorInsuranceType: null,
  selectedProduct: null,
  proposalId: null,
  productDetails: null,
  formData: {},
  formErrors: {},
};

export const generalSlice = createSlice({
  name: 'generalSlice',
  initialState,
  reducers: {
    setPolicy: (state, action) => {
      state.selectedPolicy = action.payload;
    },
    setRequestTypes: (state, action) => {
      state.requestTypes = action.payload;
    },
    setIsIntro: (state, action) => {
      state.isIntro = action.payload;
    },
    setNotification: (state, action) => {
      state.unreadNotification = action.payload;
    },
    setSelectedPolicyObject: (state, action) => {
      state.selectedPolicyObject = action.payload;
    },
    setIncreseCount: state => {
      state.unreadNotification = state.unreadNotification + 1;
    },
    setDecreseCount: state => {
      if (state?.unreadNotification > 0) {
        state.unreadNotification = state.unreadNotification - 1;
      }
    },
    setSettings: (state, action) => {
      state.settings = action.payload;
    },
    setMotorInsuranceType: (state, action) => {
      state.motorInsuranceType = action.payload;
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
    setProposalId: (state, action) => {
      state.proposalId = action.payload;
    },
    setProductDetails: (state, action) => {
      state.productDetails = action.payload;
    },
    setFormData: (state, action) => {
      state.formData = action.payload;
    },
    setFormErrors: (state, action) => {
      state.formErrors = {
        ...state.formErrors,
        ...action.payload,
      };
    },
    resetMotorInsuranceFlow: (state) => {
      state.motorInsuranceType = null;
      state.selectedProduct = null;
      state.proposalId = null;
      state.productDetails = null;
      state.formData = {};
      state.formErrors = {};
    },
  },
});
export const {
  setRequestTypes,
  setSettings,
  setPolicy,
  setIsIntro,
  setNotification,
  setIncreseCount,
  setDecreseCount,
  setSelectedPolicyObject,
  setMotorInsuranceType,
  setSelectedProduct,
  setProposalId,
  setProductDetails,
  setFormData,
  setFormErrors,
  resetMotorInsuranceFlow,
} = generalSlice.actions;
export const generalReducer = generalSlice.reducer;
