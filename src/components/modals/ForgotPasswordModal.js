import React, {useEffect, useRef, useState} from 'react';
import {View, Modal, TouchableOpacity, TextInput} from 'react-native';
import {InterBold, InterRegular, InputField, Button} from '../index';
import {vw, vh, COLORS} from '../../utils';
import {Toast, getMessage} from '../../api/APIHelpers';
import {generalPost} from '../../api/fetchHelpers';
import {generalAuthEndpoints} from '../../api/config';

const OTP_TYPE_ACCOUNT_REGISTRATION = 1;
const OTP_TYPE_RESET_PASSWORD = 2;
const OTP_TYPE_LOGIN = 3;

const ForgotPasswordModal = ({
  visible,
  onClose,
  onVerified,
  mode = 'forgotPassword',
  initialIdentifier = '',
  initialUserId = null,
  initialOtp = '',
}) => {
  const isSignupFlow = mode === 'signup';
  const [email, setEmail] = useState(initialIdentifier);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(isSignupFlow ? 'otp' : 'email');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [userId, setUserId] = useState(initialUserId);
  const otpRefs = useRef([]);

  useEffect(() => {
    if (visible) {
      setEmail(initialIdentifier || '');
      setUserId(initialUserId || null);
      setStep(isSignupFlow ? 'otp' : 'email');
      const otpValue = String(initialOtp || '');
      if (otpValue && otpValue.length === 6) {
        setOtp(otpValue.split(''));
      } else {
        setOtp(['', '', '', '', '', '']);
      }
    }
  }, [visible, initialIdentifier, initialUserId, isSignupFlow, initialOtp]);

  useEffect(() => {
    if (visible && step === 'otp') {
      const timer = setTimeout(() => {
        otpRefs.current[0]?.focus();
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [visible, step]);

  const handleSendOtp = async () => {
    if (isSignupFlow) {
      return;
    }
    try {
      if (!email?.trim()) {
        throw new Error('Please enter Email / Identifier');
      }
      setLoading(true);
      const res = await generalPost(
        generalAuthEndpoints.forgotPassword,
        {
          identifier: email.trim(),
        },
        false,
      );
      console.log(JSON.stringify(res) + 'RESSS');
      if (!res?.success || !res?.data?.UserId) {
        throw new Error(res?.message || 'Unable to send OTP.');
      }
      setUserId(res?.data?.UserId);
      setStep('otp');
      Toast.success(res?.message || 'OTP has been sent.');
    } catch (error) {
      Toast.error(getMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (value, index) => {
    const sanitized = value.replace(/[^0-9]/g, '');
    const newOtp = [...otp];
    if (!sanitized) {
      newOtp[index] = '';
      setOtp(newOtp);
      return;
    }
    newOtp[index] = sanitized.slice(-1);
    setOtp(newOtp);
    if (index < otpRefs.current.length - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyPress = (event, index) => {
    if (event.nativeEvent.key === 'Backspace' && !otp[index]) {
      if (index > 0) {
        otpRefs.current[index - 1]?.focus();
      }
    }
  };

  const handleVerifyPin = async () => {
    try {
      if (!userId) {
        throw new Error('Missing user reference.');
      }
      const otpValue = otp.join('');
      if (otpValue.length !== 6) {
        throw new Error('Please enter the 6-digit OTP.');
      }
      setLoading(true);
      res = await generalPost(
        generalAuthEndpoints.verifyOtp,
        {
          userId: userId,
          Otp: Number(otpValue),
          OtpType: isSignupFlow
            ? OTP_TYPE_ACCOUNT_REGISTRATION
            : OTP_TYPE_RESET_PASSWORD,
        },
        false,
      );

      if (!res?.success) {
        throw new Error(
          res?.data?.message || res?.message || 'Unable to verify OTP.',
        );
      }
      Toast.success(
        res?.data?.message || res?.message || 'OTP verified successfully.',
      );
      resetModal();
      onClose();
      if (onVerified) {
        onVerified({
          userId: res?.data?.userId || userId,
          data: res?.data,
        });
      }
    } catch (error) {
      Toast.error(getMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    try {
      if (!email?.trim()) {
        throw new Error('Please enter Email / Identifier');
      }
      setLoading(true);
      const res = await generalPost(
        generalAuthEndpoints.resendOtp,
        {
          identifier: email.trim(),
        },
        false,
      );
      if (!res?.success) {
        throw new Error(res?.message || 'Unable to resend OTP.');
      }
      Toast.success(res?.message || 'OTP resent successfully.');
    } catch (error) {
      Toast.error(getMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLogin = () => {
    resetModal();
    onClose();
  };

  const resetModal = () => {
    setStep('email');
    setEmail('');
    setOtp(['', '', '', '', '', '']);
    setUserId(null);
    setLoading(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <InterRegular style={styles.closeText} name={'×'} />
          </TouchableOpacity>

          <InterBold
            style={styles.title}
            name={isSignupFlow ? 'Verify Your Account' : 'Reset Your Password'}
          />

          {step === 'email' ? (
            <>
              <InterRegular
                style={styles.subtitle}
                name={'Join us to get started with our services'}
              />

              <InterRegular style={styles.fieldLabel} name={'Email Address'} />
              <InputField
                placeholder="Enter Email Address"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Button
                name="Send Verification Code"
                onPress={handleSendOtp}
                loading={loading}
                containerStyle={styles.button}
              />

              <TouchableOpacity onPress={handleBackToLogin}>
                <InterRegular style={styles.backText} name={'Back to Login'} />
              </TouchableOpacity>
            </>
          ) : (
            <>
              <InterRegular
                style={styles.subtitle}
                name={
                  isSignupFlow
                    ? 'Enter the 6-digit code sent to your email'
                    : 'Verify your identity with the PIN'
                }
              />

              <View style={styles.otpContainer}>
                {otp.map((digit, index) => (
                  <TextInput
                    key={index}
                    style={styles.otpBox}
                    value={digit}
                    onChangeText={value => handleOtpChange(value, index)}
                    keyboardType="numeric"
                    maxLength={1}
                    ref={ref => (otpRefs.current[index] = ref)}
                    onKeyPress={event => handleOtpKeyPress(event, index)}
                  />
                ))}
              </View>

              <TouchableOpacity onPress={handleResendCode}>
                <InterRegular style={styles.resendText} name={'Resend Code'} />
              </TouchableOpacity>

              <Button
                name="Verify PIN"
                onPress={handleVerifyPin}
                loading={loading}
                containerStyle={styles.button}
              />
            </>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = {
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 4,
    padding: vw * 6,
    width: '85%',
  },
  closeButton: {
    position: 'absolute',
    top: vw * 4,
    right: vw * 4,
    zIndex: 1,
  },
  closeText: {
    fontSize: vh * 3,
    color: COLORS.black + '88',
  },
  title: {
    fontSize: vh * 2.4,
    color: COLORS.pink,
    textAlign: 'center',
    marginBottom: vh * 1,
  },
  subtitle: {
    fontSize: vh * 1.6,
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: vh * 3,
  },
  fieldLabel: {
    fontSize: vh * 1.4,
    color: COLORS.pink,
    textAlign: 'left',
    marginBottom: vh * 0.5,
  },
  button: {
    backgroundColor: COLORS.pink,
    marginTop: vh * 2,
  },
  backText: {
    fontSize: vh * 1.6,
    color: COLORS.pink,
    textAlign: 'center',
    marginTop: vh * 2,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: vh * 2,
  },
  otpBox: {
    width: vw * 10,
    height: vh * 6,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: vw * 2,
    textAlign: 'center',
    fontSize: vh * 2,
    color: COLORS.black,
  },
  resendText: {
    fontSize: vh * 1.6,
    color: COLORS.pink,
    textAlign: 'center',
    marginTop: vh * 1,
  },
};

export default ForgotPasswordModal;
