import React, {useState} from 'react';
import {View, Modal, TouchableOpacity} from 'react-native';
import {InterBold, InterRegular, InputField, Button} from '../index';
import {vw, vh, COLORS} from '../../utils';

const OtpModal = ({visible, onClose, onVerified}) => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      console.log('Verify OTP:', otp);
      onVerified();
    } catch (error) {
      console.error('Verify OTP error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = () => {
    console.log('Resend OTP');
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <InterRegular style={styles.closeText} name={'×'} />
          </TouchableOpacity>
          
          <InterBold style={styles.title} name={'Enter OTP'} />
          <InterRegular 
            style={styles.subtitle} 
            name={'Enter the 6-digit code sent to your email'} 
          />
          
          <InputField
            placeholder="Enter OTP"
            value={otp}
            onChangeText={setOtp}
            keyboardType="numeric"
            maxLength={6}
          />
          
          <Button
            title="Verify"
            onPress={handleVerifyOtp}
            loading={loading}
            style={styles.button}
          />
          
          <TouchableOpacity onPress={handleResendOtp} style={styles.resendContainer}>
            <InterRegular style={styles.resendText} name={'Resend Code'} />
          </TouchableOpacity>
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
    color: COLORS.darkGray,
  },
  title: {
    fontSize: vh * 2.4,
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: vh * 1,
  },
  subtitle: {
    fontSize: vh * 1.6,
    color: COLORS.darkGray,
    textAlign: 'center',
    marginBottom: vh * 3,
  },
  input: {
    marginBottom: vh * 2,
    textAlign: 'center',
    fontSize: vh * 2,
    letterSpacing: vw * 2,
  },
  button: {
    marginTop: vh * 1,
    marginBottom: vh * 2,
  },
  resendContainer: {
    alignItems: 'center',
  },
  resendText: {
    fontSize: vh * 1.6,
    color: COLORS.primary,
  },
};

export default OtpModal;