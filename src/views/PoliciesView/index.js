import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {SinglePolicyView} from './components';
import Loader from '../../components/Loader';
import moment from 'moment';
import {NoDataView} from '../../components';
import {formatCurrency} from '../../utils';

const PoliciesView = ({data, loading}) => {
  const ListFooterComponent = () => loading && <Loader />;
  const renderItem = ({item, index}) => (
    <SinglePolicyView
      coverage={item?.sumInsured ? formatCurrency(item?.sumInsured) : '--'}
      next={item?.nextPremium ? formatCurrency(item?.nextPremium) : '--'}
      policyNo={item?.policyNumber ?? '-'}
      terms={item?.term ?? '-'}
      dueDate={
        item?.lastDueDate &&
        moment(item?.lastDueDate, 'YYYY-MM-DD').format('DD-MM-YYYY')
      }
      isDateSame={
        moment(item?.lastDueDate).format('YYYY-MM-DD') ==
        moment(item?.maturityDate, 'DD-MM-YYYY').format('YYYY-MM-DD')
      }
      key={index}
      company={item?.company}
      productName={item?.productName}
      name={item?.policyInsured ?? '-'}
    />
  );
  return (
    <View style={styles.container}>
      <FlatList
        ListEmptyComponent={!loading && NoDataView}
        ListFooterComponent={ListFooterComponent}
        showsVerticalScrollIndicator={false}
        key={'policies'}
        renderItem={renderItem}
        data={data}
        loading={loading}
      />
    </View>
  );
};
export default PoliciesView;
