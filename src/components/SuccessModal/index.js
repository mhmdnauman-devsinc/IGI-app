import React from 'react';
import {Image, Modal, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {icons} from '../../assets';
import {Button, InterBold, InterRegular} from '..';

const SuccessModal = ({visible, onRequestClose, message, onPressContinue}) => {
  return (
    <Modal
      onRequestClose={onRequestClose}
      visible={visible}
      statusBarTranslucent
      transparent>
      <View style={styles.container}>
        <View style={styles.modalView}>
          <TouchableOpacity onPress={onRequestClose} style={styles.closeView}>
            <Image style={styles.closeIcon} source={icons.close} />
          </TouchableOpacity>
          <View style={styles.circled}>
            <Image style={styles.tickIcon} source={icons.tick} />
          </View>
          <InterBold style={styles.sucessText} name={'Successful!'} />
          <InterRegular style={styles.customMessage} name={message} />
          <Button
            onPress={() => {
              if (typeof onPressContinue === 'function') {
                onPressContinue();
              }
              onRequestClose();
            }}
            containerStyle={styles.btn}
            name={'Continue'}
          />
        </View>
      </View>
    </Modal>
  );
};

export default SuccessModal;
