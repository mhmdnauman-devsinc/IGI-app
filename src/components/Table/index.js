import React from 'react';
import {StyleSheet, View} from 'react-native';
import InterBold from '../InterBold';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS, vh, vw} from '../../utils';
import InterRegular from '../InterRegular';

const Table = ({thead, tbody, secondHeader}) => {
  const statusColors = {
    bronze: COLORS.bronze,
    silver: COLORS.darkGray,
    gold: COLORS.gold,
    platinum: COLORS.placeholderColor,
  };

  const getStatusColor = status => {
    return statusColors[status?.toLowerCase()] || COLORS.black;
  };
  return (
    <View style={styles.shadowContainer}>
      {secondHeader && (
        <View style={styles.secondHeaderRow}>
          {secondHeader.map((item, index) => {
            const isLast = index === secondHeader.length - 1;
            return (
              <View
                key={item?.key}
                style={[
                  styles.secondHeaderCell,
                  isLast ? styles.secondRight : styles.secondLeft,
                ]}>
                <InterBold style={styles.headerText} name={item?.name} />
              </View>
            );
          })}
        </View>
      )}
      <LinearGradient
        start={{x: 1, y: 0}}
        end={{x: 0, y: 0}}
        colors={[COLORS.lightBlue, COLORS.btn2Color]}
        style={[styles.row, secondHeader ? '' : styles.headerCurved]}>
        {thead?.length > 0 &&
          thead?.map((item, index) => (
            <View
              key={index}
              style={[styles.header, {width: `${100 / thead.length}%`}]}>
              <InterBold
                style={styles.headerText}
                key={index}
                name={item?.name ?? '--'}
              />
            </View>
          ))}
      </LinearGradient>

      {tbody?.map((row, rowIndex) => (
        <View
          key={rowIndex}
          style={[
            styles.row,
            {
              backgroundColor:
                rowIndex % 2 === 0 ? COLORS.white : COLORS.lightGray,
            },
          ]}>
          {thead?.map((col, colIndex) => (
            <View
              key={colIndex}
              style={[styles.cell, {width: `${100 / thead?.length}%`}]}>
              <InterRegular
                style={[
                  styles.cellText,
                  col?.key === 'vitalityStatus' && {
                    color: getStatusColor(row?.[col?.key]), fontWeight: 700,
                  },
                ]}
                name={row?.[col?.key]}
              />
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

export default Table;

const styles = StyleSheet.create({
  row: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  header: {
    paddingVertical: vh * 1.5,
    paddingHorizontal: vw,
  },
  cell: {
    paddingVertical: vh,
  },
  headerText: {
    fontSize: vw * 3.2,
    color: COLORS.white,
  },
  headerCurved: {
    borderTopLeftRadius: vw * 3,
    borderTopRightRadius: vw * 3,
  },
  cellText: {
    fontSize: vw * 3.2,
  },
  shadowContainer: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 2,
  },
  secondHeaderRow: {
    flexDirection: 'row',
  },
  secondHeaderCell: {
    paddingVertical: vw,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondLeft: {
    backgroundColor: COLORS.lightBlue,
    width: '74%',
    borderTopLeftRadius: vw * 3,
  },
  secondRight: {
    backgroundColor: COLORS.btn2Color,
    width: '26%',
    borderTopRightRadius: vw * 3,
  },
});
