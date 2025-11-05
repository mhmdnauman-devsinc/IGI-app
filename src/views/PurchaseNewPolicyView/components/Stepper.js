import React, {Fragment} from 'react';
import {StyleSheet, View} from 'react-native';
import {COLORS, vh, vw} from '../../../utils';
import {InterBold, InterMedium} from '../../../components';
import LinearGradient from 'react-native-linear-gradient';

const Stepper = ({steps, currentStep}) => {
  return (
    <Fragment>
      <View style={styles.container}>
        <View style={styles.row}>
          {steps?.map((record, index) => (
            <View
              key={index}
              style={{
                width: `${100 / steps?.length}%`,
              }}>
              <View style={styles.singleContainer}>
                <View style={styles.circleView}>
                  <InterBold style={styles.stepText} name={index + 1} />
                </View>
              </View>
              <InterMedium style={styles.stepHeading} name={record?.name} />
            </View>
          ))}
        </View>
        <View style={[styles.row, {marginTop: vh * 2}]}>
          <View style={styles.progressLined} />
          <LinearGradient
            start={{x: 1, y: 0}}
            end={{x: 0, y: 0}}
            style={[
              styles.line,
              {width: `${((currentStep + 1) / steps?.length) * 100}%`},
            ]}
            colors={[COLORS.lightBlue, COLORS.btn2Color]}
          />
        </View>
      </View>
    </Fragment>
  );
};
export default Stepper;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    width: '100%',
  },
  singleContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleView: {
    height: vw * 9,
    width: vw * 9,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (vw * 9) / 2,
    backgroundColor: COLORS.btn2Color,
  },
  stepText: {
    color: COLORS.white,
    fontSize: vw * 3.5,
  },
  stepHeading: {
    marginTop: vh,
  },
  line: {
    position: 'absolute',
    height: vh * 0.5,
    borderRadius: vw * 3,
  },
  progressLined: {
    width: '100%',
    backgroundColor: COLORS.disabled,
    height: vh * 0.5,
    borderRadius: vw * 3,
  },
});
