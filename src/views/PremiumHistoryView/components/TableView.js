import React, {useMemo} from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {COLORS, formatCurrency, vh, vw} from '../../../utils';
import {InterBold, InterRegular} from '../../../components';
import {icons} from '../../../assets';
import moment from 'moment';
const TableView = ({
  totalPages,
  data,
  onSelectType,
  onPressIncDec,
  page,
  perPage,
  selectedPolicyObject,
}) => {
  const header = [
    'Sno',
    selectedPolicyObject?.company === 'Takaful'
      ? 'Contribution Received '
      : 'Premium Received',
    selectedPolicyObject?.company === 'Takaful'
      ? 'Contribution Clearance Date'
      : 'Premium Clearance Date',
  ];
  const values = useMemo(() => {
    return data?.map((item, index) => ({
      sno: (page - 1) * perPage + 1 + index,
      premiumRecieved: formatCurrency(item?.premiumRecieved),
      premiumClearanceDate: moment(
        item?.premiumClearanceDate,
        'YYYY-MM-DD',
      ).format('DD-MMM-YYYY'),
    }));
  }, [data]);

  return (
    <View>
      <View style={styles.tableRow}>
        {header?.map((coloum, index) => (
          <View
            key={index}
            style={[styles.equalView, {width: index == 0 ? '10%' : '45%'}]}>
            <InterBold style={styles.heading} name={coloum} />
          </View>
        ))}
      </View>
      <View style={styles.borderedView}>
        {values?.map((row, index) => (
          <View
            key={index}
            style={[
              styles.valuesRow,
              index % 2 == 1 && {backgroundColor: COLORS.borderColorLight},
            ]}>
            {Object.values(row)?.map((item, _index) => (
              <View
                key={_index}
                style={[
                  styles.equalView,
                  {width: _index == 0 ? '10%' : '45%'},
                ]}>
                <InterRegular style={styles.values} name={item} />
              </View>
            ))}
          </View>
        ))}
        <View style={[styles.simpleRow, styles.paddingView]}>
          <View style={styles.simpleRow}>
            <TouchableOpacity
              onPress={() => onSelectType('Per Page')}
              style={styles.numberOfPagesView}>
              <InterRegular style={styles.pagesCount} name={perPage} />
              <Image
                style={styles.arrowDownIcon}
                source={icons.arrowDownSlim}
              />
            </TouchableOpacity>
            <InterRegular style={styles.perPage} name={'per page'} />
          </View>

          <View style={styles.simpleRow}>
            <TouchableOpacity
              onPress={() => onSelectType('Page')}
              style={styles.numberOfPagesView}>
              <InterRegular style={styles.pagesCount} name={page} />
              <Image
                style={styles.arrowDownIcon}
                source={icons.arrowDownSlim}
              />
            </TouchableOpacity>
            <InterRegular
              style={styles.perPage}
              name={`of ${totalPages}  Page${totalPages > 1 ? 's' : ''}`}
            />
            <TouchableOpacity
              onPress={() => onPressIncDec('dec')}
              style={styles.arrows}>
              <Image style={styles.inherit} source={icons.arrowLeftSlim} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onPressIncDec('inc')}
              style={styles.arrows}>
              <Image style={styles.inherit} source={icons.arrowRightSlim} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};
export default TableView;

const styles = StyleSheet.create({
  tableRow: {
    width: '100%',
    borderTopLeftRadius: vw * 3,
    borderTopRightRadius: vw * 3,
    backgroundColor: COLORS.buttonColor,
    flexDirection: 'row',
  },
  equalView: {
    width: '50%',
    borderRightWidth: 1,
    borderColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    color: COLORS.white,
    marginVertical: vh * 1.5,
  },
  valuesRow: {
    width: '100%',
    flexDirection: 'row',
  },
  values: {
    width: '100%',
    marginVertical: vh * 1.5,
  },
  borderedView: {
    borderWidth: 1,
    borderColor: COLORS.gray + '44',
  },
  simpleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paddingView: {
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: vw * 4,
    paddingVertical: vh * 2,
  },
  numberOfPagesView: {
    height: vh * 2.5,
    width: vw * 10,
    borderRadius: vw,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.buttonColor,
  },
  pagesCount: {
    fontSize: vh * 1.4,
    color: COLORS.white,
  },
  perPage: {
    fontSize: vh * 1.3,
    marginLeft: vw * 2,
  },
  arrows: {
    marginTop: vh * 0.5,
    width: '6%',
    height: vh * 2,
    marginLeft: vw * 2,
  },
  inherit: {
    height: '70%',
    width: '70%',
    resizeMode: 'contain',
  },
  arrowDownIcon: {
    marginLeft: vw,
    height: '50%',
    width: '20%',
    resizeMode: 'contain',
  },
});
