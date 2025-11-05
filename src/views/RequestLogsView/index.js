import React from 'react';
import {View, TouchableOpacity, FlatList, ScrollView} from 'react-native';
import styles from './styles';
import {InterSemiBold, NoDataView} from '../../components';
import {COLORS} from '../../utils';
import {SingleRequestLog} from './components';
import Loader from '../../components/Loader';
import moment from 'moment';

const RequestLogsView = ({
  tabs,
  onPressTab,
  selcetedTab,
  data,
  loading,
  onEndReached,
}) => {
  const renderItem = ({item, index}) => (
    <SingleRequestLog
      key={index}
      crNumber={item?.cR_Number ?? '--'}
      taskId={item?.taskId ?? '--'}
      serviceType={
        selcetedTab === 'Fund Switching'
          ? 'Fund Switching'
          : item?.serviceTypeDescription ?? '--'
      }
      customerName={item?.customerName ?? '--'}
      customerEmail={item?.customerEmail ?? '--'}
      mobileNumber={item?.mobileNumber ?? '--'}
      status={
        selcetedTab === 'Complaints'
          ? item?.complaintStatus
          : selcetedTab === 'Service Requests'
          ? item?.serviceStatus
          : selcetedTab === 'Appointments'
          ? item?.appointmentStatus
          : selcetedTab === 'Fund Switching'
          ? item?.serviceStatus
          : item?.surrenderStatus
      }
      tab={selcetedTab}
      name={
        selcetedTab === 'Fund Switching'
          ? item?.customerName
          : item?.firstName + ' ' + item?.lastName
      }
      contactNumber={item?.contactNumber ?? '--'}
      complaintNumber={item?.complaintNumber ?? '--'}
      policyNumber={item?.policyNumber ?? '--'}
      email={
        selcetedTab === 'Fund Switching'
          ? item?.customerEmail
          : item?.emailAddress
      }
      createdOn={
        item?.createdOn
          ? moment(item?.createdOn, 'YYYY-MM-DD').format('DD-MM-YYYY')
          : '--'
      }
      accountTitle={item?.accountTitle}
      surrenderType={
        item?.surrenderType == 1 ? 'Full Surrender' : 'Partial Surrender'
      }
      complaintDescription={item?.complaintDescription ?? '-'}
      appointmentNumber={item?.appointmentNumber ?? '-'}
      appointmentMode={item?.appointmentMode == 1 ? 'Call' : 'On-Premises'}
      appointmentDate={moment(item?.appointmentDate, 'YYYY-MM-DD').format(
        'DD-MM-YYYY',
      )}
    />
  );

  const ListFooterComponent = loading && <Loader />;

  return (
    <View style={styles.container}>
      <ScrollView horizontal style={styles.curvedView}>
        {tabs?.map((tab, index) => (
          <TouchableOpacity
            onPress={() => onPressTab(tab)}
            key={index}
            style={[
              styles.singleItem,
              selcetedTab == tab && {backgroundColor: COLORS.buttonColor},
            ]}>
            <InterSemiBold
              style={[
                styles.singleTabText,
                selcetedTab === tab && {color: COLORS.white},
              ]}
              name={tab}
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
      <FlatList
        showsVerticalScrollIndicator={false}
        key={'serviceRequest'}
        ListEmptyComponent={!loading && NoDataView}
        keyExtractor={(item, index) => index.toString()}
        ListFooterComponent={ListFooterComponent}
        renderItem={renderItem}
        contentContainerStyle={styles.paddingView}
        data={data}
        onEndReachedThreshold={0.1}
        onEndReached={onEndReached}
      />
    </View>
  );
};
export default RequestLogsView;
