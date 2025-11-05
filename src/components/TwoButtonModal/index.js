import React from 'react';
import {Image, Modal, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {icons, images} from '../../assets';
import {Button, InterRegular} from '..';
import {COLORS, vw} from '../../utils';

const TwoButtonModal = ({visible, onRequestClose, onPressYes, onPressNo}) => {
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
          <Image style={styles.dangerIcon} source={images.danger} />
          <InterRegular
            style={styles.centerAlign}
            name={'Are you sure you want to \n  delete beneficiary?'}
          />
          <View style={styles.row}>
            <Button
              onPress={onPressYes}
              name={'YES'}
              containerStyle={styles.btnContainer}
            />
            <Button
              onPress={onPressNo}
              name={'NO'}
              containerStyle={[
                styles.btnContainer,
                {backgroundColor: COLORS.btn2Color, marginLeft: vw * 3},
              ]}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default TwoButtonModal;
