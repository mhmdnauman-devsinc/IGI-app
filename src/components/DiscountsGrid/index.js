import React from 'react';
import InterSemiBold from '../InterSemiBold';
import {StyleSheet, View} from 'react-native';
import InterMedium from '../InterMedium';
import InterBold from '../InterBold';
import {COLORS, vh, vw} from '../../utils';

const DiscountsGrid = ({discountsAvailed}) => {
  return (
    <>
      <InterSemiBold
        style={[styles.headingText, styles.topSpace]}
        name="Discounts Availed"
      />
      <View style={styles.availedGrid}>
        {discountsAvailed?.map((item, idx) => (
          <View key={idx} style={[styles.whiteBg, styles.availedCard]}>
            <InterMedium style={styles.amountText} name={item?.month} />
            <InterBold style={styles.percentText} name={item?.percent} />
            <InterMedium style={styles.amountText} name={item?.amount} />
          </View>
        ))}
      </View>
    </>
  );
};

export default DiscountsGrid;

const styles = StyleSheet.create({
  headingText: {
    fontSize: vw * 4.5,
    textAlign: 'left',
  },
  topSpace: {
    marginTop: vh * 2,
  },
  whiteBg: {
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 4,
    backgroundColor: COLORS.white,
    borderRadius: vw * 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
    marginVertical: vh * 0.7,
  },
  availedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: vh,
  },
  availedCard: {
    width: '48%',
  },
  percentText: {
    fontSize: vw * 7,
  },
  amountText: {
    fontSize: vw * 4.2,
    color: COLORS.grayish,
  },
});
