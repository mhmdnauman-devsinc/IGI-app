import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
} from 'react-native';
import COLORS from './colors';
import {vh, vw} from './dimenstions';
import ArrowDown from './assets/arrowDown.png';

export default function Dropdown({
  mode = 'list',
  containerStyle = {},
  labelStyle = {},
  label = '',
  selectedLabelStyle,
  allowRepeatedSelection = true,
  dropdDownIcon = null,
  dropDownPickerContainer = {},
  dropDownIconStyle = {},
  isMultiSelect = true,
  data = [
    {label: 'James', value: 1},
    {label: 'Anderson', value: 2},
    {label: 'Ali', value: 3},
    {label: 'Aun', value: 4},
  ],
  onSelect,
  placeholder = 'Select an option',
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState([]);

  const handleSelect = item => {
    if (allowRepeatedSelection) {
      addData(item);
    } else {
      let isRecordExist = selected?.some(_item => item?.value === _item?.value);
      if (!isRecordExist) {
        addData(item);
      }
    }
    setOpen(false);
    if (onSelect) onSelect(item);
  };

  const addData = item => {
    setSelected([...selected, item]);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={[styles.labelStyle, labelStyle]}>{label}</Text>}
      <TouchableOpacity
        style={[styles.dropdown, dropDownPickerContainer]}
        onPress={() => setOpen(!open)}>
        {!isMultiSelect && (
          <Text style={[styles.selectedLabelStyle, selectedLabelStyle]}>
            {selected?.length > 0 ? selected[0]?.label : placeholder}
          </Text>
        )}
        <View style={styles.multiSelectontainer}>
          {isMultiSelect && !selected?.length > 0 && (
            <Text style={[styles.selectedLabelStyle, selectedLabelStyle]}>
              {placeholder}
            </Text>
          )}
          {isMultiSelect &&
            selected?.map((_item, _index) => (
              <TouchableOpacity style={styles.singleSelectedView} key={_index}>
                <Text>{_item?.label}</Text>
              </TouchableOpacity>
            ))}
        </View>

        <Image
          style={[styles.dropDownIconStyle, dropDownIconStyle]}
          source={dropdDownIcon ? dropdDownIcon : ArrowDown}
        />
      </TouchableOpacity>

      {open && (
        <FlatList
          data={data}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({item, index}) => (
            <TouchableOpacity
              activeOpacity={0.8}
              key={index}
              style={styles.item}
              onPress={() => handleSelect(item)}>
              <Text>{item?.label}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    paddingVertical: vh * 1.5,
    paddingHorizontal: vw * 4,
    borderWidth: 1,
    borderColor: COLORS.black + '33',
    borderRadius: vw * 2,
  },
  item: {
    paddingVertical: vh,
    paddingHorizontal: vw,
    borderWidth: 1,
    borderColor: COLORS.black + '22',
  },

  labelStyle: {
    marginVertical: vh,
  },
  selectedLabelStyle: {
    width: '90%',
  },
  dropDownIconStyle: {
    width: '10%',
    height: '100%',
    resizeMode: 'contain',
  },
  multiSelectontainer: {
    width: '90%',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  singleSelectedView: {
    marginRight: vw,
    marginBottom: vh,
    paddingVertical: vh,
    backgroundColor: COLORS.grey + '55',
    paddingHorizontal: vw * 2,
    borderRadius: vw * 2,
  },
  mutliSelectText: {},
});
