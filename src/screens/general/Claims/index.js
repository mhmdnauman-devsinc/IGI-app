import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {COLORS, vh} from '../../../utils';

const GeneralClaims = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>General Insurance - Claims</Text>
    </View>
  );
};

export default GeneralClaims;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: vh * 2.2,
    color: COLORS.black,
  },
});


