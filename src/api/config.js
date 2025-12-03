export const base_url = 'https://customerportal.igilife.com.pk/backend/api/';
// export const base_url = 'http://10.40.64.98:8082/api/';
// export const pages_base_url = 'http://10.40.64.98:8082/';

export const general_backend_base_url = 'http://localhost:5159/api';

export const pages_base_url =
  'https://customerportal.igilife.com.pk/CustomerPortal/';
// export const base_url = 'http://customerportal.igilife.com.pk/api/';

export const generalAuthEndpoints = {
  login: '/Auth/login',
  signup: '/Auth/sign-up',
  verifyOtp: '/Auth/verify-otp',
  resendOtp: '/Auth/resend-otp',
  forgotPassword: '/Auth/forget-password',
  createPassword: '/Auth/create-password',
  resetPassword: '/Auth/reset-password',
  getUserProfile: '/Auth/GetUserDetailsByJwt',
};

export const endpoints = {
  auth: {
    login: 'Account/Login',
    forgotPassword: 'Account/ForgetPasswordEmail',
    resendOtp: 'Account/ResendOtp',
    verifyOtp: 'Account/OtpVerification',
    resetPassword: 'Account/ResetPassword',
    signup: 'Account/RegisterUser',
    profile: 'Account/GetProfileDetail',
    changePassword: 'Account/ChangePassword',
    notifications: 'Account/UserNotification',
    readNotification: 'Account/readNotification',
    readNotifications: 'Account/ReadAllNotification',
    savePublicKey: 'Account/SaveBiometricKey',
    uplaodProfileImage: 'Account/UploadProfileImage',
    loginWithBiometric: 'Account/LoginWithBiometric',
    logout: 'Account/Logout',
    removeImage: 'Account/DeleteProfileImage',
  },
  serviceRequest: {
    create: 'ServiceRequest/CreateServiceRequest',
    logs: 'ServiceRequest/GetServiceRequestListByUser',
    vitalityRequest: 'ServiceRequest/VitalityMemberShipRequest',
    downloadPdf: 'AccountStatement/GetAccountStatementPDF',
    premiumConfirmationLetter: 'ServiceRequest/PremiumConfirmationLetter',
  },
  appointment: {
    create: 'Appointment/CreateAppointment',
    logs: 'Appointment/GetAppointmentListByUser',
  },
  complain: {
    create: 'Complaint/CreateComplaint',
    logs: 'Complaint/GetComplaintListByUser',
  },
  beneficiaryDetails: {
    all: 'BeneficiaryDetail/GetBeneficiaryDetailsByPolicyNumber',
  },
  personalDetails: {
    details: 'PersonalDetail/GetPersonalDetailsByPolicyNumber',
  },
  supplementaryDetails: {
    details: 'SupplementaryDetail/GetSupplementaryDetailsByPolicyNumber',
  },
  policies: {
    details: 'ProductDetail/GetProductDetailsByPolicyNumber',
    myPolicies: 'UserPolicy/GetUserPoliciesByCnicNumber',
    policiyDetail: 'UserPolicy/GetPolicyByPolicyNumber',
  },
  general: {
    requestTypes: 'ServiceRequest/GetServiceRequestList',
    createRequest: 'ServiceRequest/CreateServiceRequest',
    uploadImage: 'ServiceRequest/UploadAttachment',
    faqs: 'Dashboard/FAQsList',
    settings: 'Account/Settings',
  },
  premiumHistory: {
    history: 'PremiumHistory/GetPremiumHistoriesByPolicyNumber',
  },
  surrender: {
    createRequest: 'SurrenderRequest/CreateSurrenderRequest',
    logs: 'SurrenderRequest/GetSurrenderRequestByUser',
  },
  payment: {
    createTransaction: 'Payment/PaymentRequest',
  },
  banner: {
    getAllBanners: 'Banner/GetAllUserBanners',
    clickBanner: id => `Banner/ClickBanner?bannerId=${id}`,
  },
  plans: {
    getPlans: 'PlanPurchase/GetPlanListForDropdown',
    purchasePlan: 'PlanPurchase/CreatePlanRequest',
  },
  cashback: {
    getVouchers: 'Cashback/GetVoucherDetails',
    cashbackDetails: 'Cashback/CashbackDetails',
    getVouhcerTypes: 'Cashback/GetVoucherType',
    vitalityVouchers: 'Cashback/GetVitalityVoucherListByPolicy',
  },
  funds: {
    getFund: 'Funds/GetAvaliableFunds',
    createFund: 'Funds/FundswitchingRequest',
    getLogs: 'Funds/FundswitchingUserLogs',
  },
  integratedBenefit: {
    integratedBenefitDetails: 'IntegratedBenefit/GetIBListByPolicyNumber',
    vitailityOverView: 'IntegratedBenefit/VitalityPolicyReport',
  },
};
