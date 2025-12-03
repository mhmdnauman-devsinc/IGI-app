import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {Toast, getMessage} from '../../api/APIHelpers';
import {generalPost} from '../../api/fetchHelpers';
import {generalAuthEndpoints} from '../../api/config';
import {setToken, setUser} from '../../redux/authSlice';

const useGeneralSignupViewModel = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [fullName, setFullName] = useState('');
  const [cnicNumber, setCnicNumber] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [otpModalVisible, setOtpModalVisible] = useState(false);
  const [otpContext, setOtpContext] = useState({
    identifier: '',
    userId: null,
    otp: '',
  });

  const validateSignup = () => {
    if (!fullName?.trim()) {
      throw new Error('Please enter Full Name');
    }
    if (!cnicNumber?.trim()) {
      throw new Error('Please enter CNIC Number');
    }
    if (!mobileNumber?.trim()) {
      throw new Error('Please enter Mobile Number');
    }
    if (!email?.trim()) {
      throw new Error('Please enter Email');
    }
    if (!password?.trim()) {
      throw new Error('Please enter Password');
    }
  };

  const handleSignup = async () => {
    try {
      setLoading(true);
      validateSignup();
      const payload = {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: mobileNumber.trim(),
        password: password.trim(),
        cnic: cnicNumber.trim(),
        userId: 0,
        userType: 'Customer',
      };
      const res = await generalPost(
        generalAuthEndpoints.signup,
        payload,
        false,
      );
      if (!res?.success) {
        throw new Error(res?.message || 'Unable to sign up.');
      }
      const userId = res?.data?.userId ?? res?.data?.id;
      const authToken = res?.data?.token ?? res?.data?.Token;
      const otpCode = res?.data?.otp ?? res?.data?.Otp ?? '';
      if (!userId) {
        throw new Error('Unable to retrieve user reference for verification.');
      }
      if (!authToken) {
        throw new Error('Unable to retrieve authentication token.');
      }
      dispatch(setToken(authToken));
      Toast.success(
        res?.data?.message ||
          res?.message ||
          'Signup successful. Please verify OTP.',
      );
      setOtpContext({
        identifier: email.trim(),
        userId: userId,
        otp: otpCode ? String(otpCode).padStart(6, '0') : '',
      });
      setOtpModalVisible(true);
    } catch (error) {
      Toast.error(getMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    navigation.navigate('Login');
  };

  const handleOtpVerified = result => {
    setOtpModalVisible(false);
    const userData = result?.data;
    const authToken = userData?.token ?? userData?.Token;
    console.log(JSON.stringify(userData) + JSON.stringify(authToken));
    if (authToken) {
      dispatch(setUser(userData));
      dispatch(setToken(authToken));
      Toast.success(
        userData?.message ||
          'Your account has been verified successfully. Logging you in.',
      );
    } else {
      navigation.navigate('Login');
    }
  };

  const handleCloseOtpModal = () => {
    setOtpModalVisible(false);
  };

  return {
    states: {
      fullName,
      setFullName,
      cnicNumber,
      setCnicNumber,
      mobileNumber,
      setMobileNumber,
      email,
      setEmail,
      password,
      setPassword,
      loading,
      showPassword,
      setShowPassword,
      handleSignup,
      handleLogin,
      otpModalVisible,
      otpIdentifier: otpContext.identifier,
      otpUserId: otpContext.userId,
      otpInitialCode: otpContext.otp,
      handleOtpVerified,
      handleCloseOtpModal,
    },
  };
};

export default useGeneralSignupViewModel;
