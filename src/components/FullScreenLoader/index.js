import React from 'react';
import {ActivityIndicator, Modal, StyleSheet, View} from 'react-native';
import {COLORS} from '../../utils';

const FullScreenLoader = ({loading = false, color, size}) => {
  return (
    <Modal transparent statusBarTranslucent visible={loading}>
      <View style={styles.container}>
        <ActivityIndicator
          color={color ?? COLORS.white}
          size={size ?? 'large'}
        />
      </View>
    </Modal>
  );
};
export default FullScreenLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.pureBlack + '88',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
