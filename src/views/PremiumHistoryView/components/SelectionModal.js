import React from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {COLORS, vh, vw} from '../../../utils';
import {InterBold, InterRegular} from '../../../components';

const SelectionModal = ({visible, title, array, onSelectValue}) => {
  const renderItem = ({item, index}) => (
    <TouchableOpacity
      onPress={() => onSelectValue(item)}
      style={styles.itemContainer}
      key={index}>
      <InterRegular style={styles.itemStyle} name={item} />
    </TouchableOpacity>
  );
  return (
    <Modal visible={visible} statusBarTranslucent transparent>
      <View style={styles.container}>
        <View style={styles.innerView}>
          <InterBold style={styles.title} name={title} />
          <FlatList renderItem={renderItem} data={array} />
        </View>
      </View>
    </Modal>
  );
};
export default SelectionModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: COLORS.black + '77',
  },
  innerView: {
    borderTopLeftRadius: vw * 3,
    borderTopRightRadius: vw * 3,
    paddingVertical: vh * 2,
    width: '100%',
    paddingHorizontal: vw * 2,
    backgroundColor: COLORS.white,
    maxHeight: '40%',
    minHeight: vh * 10,
  },
  title: {
    fontSize: vh * 2,
    textAlign: 'left',
  },
  itemContainer: {
    marginTop: vh * 1.2,
  },
  itemStyle: {
    fontSize: vh * 1.6,
  },
});
