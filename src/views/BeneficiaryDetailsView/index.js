import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {SingleBeneficiaryView} from './components';
import Loader from '../../components/Loader';
import moment from 'moment';
import {NoDataView} from '../../components';

const BeneficiaryDetailsView = ({data, loading, selectedPolicyObject}) => {
  const renderItem = ({item, index}) => (
    <SingleBeneficiaryView
      dob={
        item?.dateOfBirth
          ? moment(item?.dateOfBirth, 'YYYY-MM-DD').format('DD-MM-YYYY')
          : '--'
      }
      relation={item?.relationWithInsured ?? '-'}
      gender={item?.gender ?? '-'}
      share={item?.sharePercentage ? item?.sharePercentage + ' %' : '-'}
      cnic={item?.cnicNumber ?? '-'}
      contact={item?.contactNumber ?? '-'}
      name={item?.beneficiaryName ?? '-'}
      key={index}
      index={index + 1}
      systemName={item?.systemName}
      companyType={selectedPolicyObject?.company}
    />
  );

  const ListHeaderComponent = () => {
    return <Loader />;
  };
  return (
    <View style={styles.container}>
      <FlatList
        ListEmptyComponent={!loading && NoDataView}
        ListHeaderComponent={loading && ListHeaderComponent}
        contentContainerStyle={styles.padding}
        showsVerticalScrollIndicator={false}
        key="beneficiary"
        renderItem={renderItem}
        data={data}
      />
    </View>
  );
};

export default BeneficiaryDetailsView;
