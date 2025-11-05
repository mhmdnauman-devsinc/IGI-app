import React, {useState} from 'react';
import {
  Image,
  StyleSheet,
  View,
  TouchableOpacity,
  LayoutAnimation,
  ScrollView,
} from 'react-native';
import {COLORS, vh, vw} from '../../utils';
import {InterBold, InterRegular} from '..';
import {icons} from '../../assets';

const ValuePicker = ({
  label,
  disabled,
  value,
  labelStyle,
  placeholder,
  array = [],
  onPressValue,
  isMandatory = false,
  allowScroll = false,
  containerStyle,
  parentContainerStyle,
}) => {
  const [showDropDown, setShowDropDown] = useState(false);

  const Wrapper = allowScroll ? ScrollView : View;

  return (
    <View style={[styles.parentContainer, parentContainerStyle]}>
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
        onPress={() => {
          setShowDropDown(!showDropDown);
          LayoutAnimation.configureNext({
            duration: 300,
            create: {
              type: LayoutAnimation.Types.easeInEaseOut,
              property: LayoutAnimation.Properties.opacity,
            },
            update: {
              type: LayoutAnimation.Types.easeInEaseOut,
            },
          });
        }}
        style={[styles.container, containerStyle]}>
        <InterRegular
          style={[
            styles.pickerText,
            placeholder && {color: COLORS.placeholderColor},
            disabled && {color: COLORS.black + '55'},
          ]}
          name={value ? value : placeholder}
        />
        <View style={styles.iconView}>
          <Image style={styles.dropDownIcon} source={icons.arrowDown} />
        </View>
      </TouchableOpacity>
      {showDropDown && (
        <View style={styles.dropDownContainer}>
          <Wrapper>
            {array?.map((item, index) => (
              <TouchableOpacity
                onPress={() => {
                  onPressValue && onPressValue(item);
                  setShowDropDown(false);
                  LayoutAnimation.configureNext(
                    LayoutAnimation.Presets.easeInEaseOut,
                  );
                }}
                key={index}
                style={styles.singleItemContainer}>
                <InterRegular style={styles.itemText} name={item?.name} />
              </TouchableOpacity>
            ))}
          </Wrapper>
        </View>
      )}
    </View>
  );
};

export default ValuePicker;
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: vh * 1.5,
    width: '100%',
    height: vh * 7,
    borderWidth: 1,
    borderRadius: vw * 2,
    paddingHorizontal: vw * 2,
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
  parentContainer: {
    width: '100%',
  },
});
