import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {SingleDetailView} from './components';
import Loader from '../../components/Loader';
import {NoDataView} from '../../components';
import {formatCurrency} from '../../utils';

const SupplementaryDetailsView = ({data, loading}) => {
  const renderItem = ({item, index}) => (
    <SingleDetailView
      sno={index + 1}
      sum={item?.sum}
      premium={item?.riderPremium}
      terms={item?.riderTerm}
      status={item?.status}
      name={item?.riderName}
      key={index}
      coveredAmount={formatCurrency(item?.coveredAmount)}
    />
  );

  const ListHeaderComponent = () => <Loader />;

  return (
    <View style={styles.container}>
      <FlatList
        ListEmptyComponent={!loading && NoDataView}
        ListHeaderComponent={loading && ListHeaderComponent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}
        renderItem={renderItem}
        key={'supDetails'}
        data={data}
      />
    </View>
  );
};
export default SupplementaryDetailsView;
