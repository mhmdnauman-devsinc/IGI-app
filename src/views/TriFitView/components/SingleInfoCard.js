import React from 'react';
import {View, Image, StyleSheet} from 'react-native';
import {InterMedium, InterSemiBold} from '../../../components';
import { COLORS, vh, vw } from '../../../utils';

const SingleInfoCard = ({icon, title, value, valueNote}) => {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Image source={icon} style={styles.icon} />
        <View style={valueNote || value ? styles.info : styles.full}>
          <InterMedium style={styles.title} name={title} />
        </View>
      </View>
        {value ? <InterSemiBold style={styles.value} name={value} /> : null}
        {valueNote ? <InterMedium style={styles.note} name={valueNote}/> : null}
    </View>
  );
};

export default SingleInfoCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    padding: vw * 4,
    borderRadius: vw * 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: vh,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 1,
  },
  left: {
    flexDirection: 'row',
    gap: vw,
  },
  icon: {
    width: vw * 6,
    height: vh * 3,
    marginRight: vw * 2,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  title: {
    fontSize: vw * 4,
    textAlign: 'left',
  },
  value: {
    fontSize: vw * 4,
  },
  note: {
    fontSize: vw * 2.8,
    width: vw * 30,
    textAlign: 'right',
  },
  info: {
    width: vw * 45,
  },
  full :{
    width: vw * 60,
  },
});
