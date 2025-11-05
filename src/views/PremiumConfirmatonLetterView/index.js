import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {NoDataView, ValuePicker} from '../../components';
import {SingleViewAndDownload} from './components';
import Loader from '../../components/Loader';

const PremiumConfirmationLetterView = ({
  policyList,
  onSelectPolicy,
  selectedPolicy,
  file,
  loading,
  onPressView,
  onPressDowload,
}) => {
  return (
    <View style={styles.container}>
      <ValuePicker
        value={selectedPolicy?.value}
        array={policyList}
        onPressValue={onSelectPolicy}
        placeholder={'--Select Policy--'}
        label={'Policy'}
      />
      {loading && <Loader />}
      {file && !loading && (
        <SingleViewAndDownload
          onPressDownload={onPressDowload}
          onPressView={onPressView}
        />
      )}
      {selectedPolicy?.value && !loading && !file && (
        <NoDataView imageStyle={styles.imageStyle} />
      )}
    </View>
  );
};
export default PremiumConfirmationLetterView;
