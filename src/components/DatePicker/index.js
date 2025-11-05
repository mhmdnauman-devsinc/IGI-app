import React, {useState} from 'react';
import {Image, StyleSheet, View, TouchableOpacity} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
import {InterBold, InterRegular} from '..';
import {icons} from '../../assets';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';

const DatePicker = ({
  mode,
  label,
  labelStyle,
  value,
  placeholder,
  onSelectValue,
  disabled,
  isMandatory,
  containerStyle = {},
  iconViewContainerStyle = {},
  pickerTextStyle = {},
}) => {
  const [showModal, setShowModal] = useState(false);
  return (
    <>
      {label && (
        <InterBold
          style={[
            styles.label,
            labelStyle,
            disabled && {color: COLORS.black + '44'},
          ]}
          name={`${label} ${isMandatory ? '*' : ''} `}
        />
      )}
      <TouchableOpacity
        disabled={disabled}
        onPress={() => setShowModal(!showModal)}
        style={[styles.container, containerStyle]}>
        <InterRegular
          style={[
            styles.pickerText,
            pickerTextStyle,
            placeholder && {color: COLORS.placeholderColor},
            disabled && {color: COLORS.black + '55'},
          ]}
          name={value ? value : placeholder}
        />
        <View
          style={[
            styles.iconView,
            iconViewContainerStyle,
            disabled && {backgroundColor: COLORS.disabled},
          ]}>
          <Image
            style={[
              styles.dropDownIcon,
              disabled && {tintColor: COLORS.disabledIconColor},
            ]}
            source={icons.calenderIcon}
          />
        </View>
      </TouchableOpacity>
      <DateTimePickerModal
        maximumDate={new Date()}
        onCancel={() => setShowModal(false)}
        mode={mode ? mode : 'date'}
        isVisible={showModal}
        onConfirm={date => {
          if (onSelectValue && typeof onSelectValue === 'function') {
            onSelectValue(moment(date).format('DD-MM-YYYY'));
          }
          setShowModal(false);
        }}
      />
    </>
  );
};

export default DatePicker;
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: vh * 1.5,
    width: '100%',
    height: vh * 7,
    borderWidth: 1,
    borderRadius: vw * 2,
    paddingLeft: vw * 2,
    borderColor: COLORS.inputBorder,
  },
  pickerText: {
    fontSize: vh * 1.4,
    textAlign: 'left',
    color: COLORS.black,
    width: '85%',
  },
  iconView: {
    width: '15%',
    height: '100%',
    borderTopRightRadius: vw * 2,
    borderBottomRightRadius: vw * 2,
    backgroundColor: COLORS.buttonColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropDownIcon: {
    width: '40%',
    resizeMode: 'contain',
    height: '60%',
  },
  singleItemContainer: {
    borderBottomWidth: 1,
    borderColor: COLORS.lineColor,
  },
  dropDownContainer: {
    width: '100%',
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    maxHeight: vh * 40,
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    borderRadius: vw * 2,
  },
  itemText: {
    marginVertical: vh * 1.5,
    marginLeft: vw * 2,
    fontSize: vh * 1.4,
    textAlign: 'left',
  },
  label: {
    marginTop: vh,
    fontSize: vh * 1.55,
    textAlign: 'left',
  },
});
