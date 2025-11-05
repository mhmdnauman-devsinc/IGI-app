import React from 'react';
import {StyleSheet, View} from 'react-native';
import {COLORS, vh, vw} from '../../../utils';
import {InterRegular, InterSemiBold} from '../../../components';

const SingleRequestLog = ({
  serviceType,
  tab,
  status,
  crNumber,
  taskId,
  customerName,
  customerEmail,
  mobileNumber,
  complaintNumber,
  policyNumber,
  name,
  email,
  contactNumber,
  complaintDescription,
  appointmentNumber,
  appointmentMode,
  appointmentDate,
  createdOn,
  accountTitle,
  surrenderType,
}) => {
  return (
    <View style={styles.detailsView}>
      <View
        style={[
          styles.statusView,
          {
            backgroundColor:
              status == 1
                ? COLORS.peach
                : status == 2
                ? COLORS.green
                : status == 3
                ? COLORS.seaBlue
                : COLORS.red,
          },
        ]}>
        <InterSemiBold
          style={styles.statusText}
          name={
            status == 1
              ? 'Pending'
              : status === 2
              ? 'Closed'
              : status == 3
              ? 'Follow Up Required'
              : 'Rejected'
          }
        />
      </View>

      <View style={[styles.row, styles.marginTop]}>
        <View style={styles.equalAlginView}>
          <InterSemiBold
            style={styles.label}
            name={
              tab === 'Service Requests' ||
              tab === 'Surrender Request' ||
              tab === 'Fund Switching'
                ? 'CR Number'
                : tab == 'Complaints'
                ? 'Complaint Number'
                : 'Appointment Number'
            }
          />
          <InterRegular
            style={styles.value}
            name={
              tab === 'Service Requests' ||
              tab === 'Surrender Request' ||
              tab === 'Fund Switching'
                ? crNumber
                : tab == 'Complaints'
                ? complaintNumber
                : appointmentNumber
            }
          />
        </View>
        <View style={styles.equalAlginView}>
          <InterSemiBold
            style={styles.label}
            name={
              tab === 'Service Requests' || tab === 'Fund Switching'
                ? 'Task Id'
                : tab === 'Complaints' || tab === 'Surrender Request'
                ? 'Policy Number'
                : ' Appointment Mode'
            }
          />
          <InterRegular
            style={styles.value}
            name={
              tab === 'Service Requests' || tab === 'Fund Switching'
                ? taskId
                : tab === 'Complaints' || tab === 'Surrender Request'
                ? policyNumber
                : appointmentMode
            }
          />
        </View>
      </View>
      <View style={[styles.row, styles.marginTop]}>
        <View style={styles.equalAlginView}>
          <InterSemiBold
            style={styles.label}
            name={tab === 'Surrender Request' ? 'Account Title' : 'Name'}
          />
          <InterRegular
            style={styles.value}
            name={
              tab === 'Service Requests'
                ? customerName
                : tab == 'Surrender Request'
                ? accountTitle
                : name
            }
          />
        </View>
        <View style={styles.equalAlginView}>
          <InterSemiBold
            style={styles.label}
            name={tab === 'Surrender Request' ? 'Surrender Type' : 'Email'}
          />
          <InterRegular
            style={styles.value}
            name={
              tab === 'Service Requests'
                ? customerEmail
                : tab === 'Surrender Request'
                ? surrenderType
                : email
            }
          />
        </View>
      </View>
      {tab !== 'Surrender Request' && (
        <View style={[styles.row, styles.marginTop]}>
          <View style={styles.equalAlginView}>
            <InterSemiBold style={styles.label} name={'Mobile Number'} />
            <InterRegular
              style={styles.value}
              name={
                tab === 'Service Requests' || tab == 'Fund Switching'
                  ? mobileNumber
                  : contactNumber
              }
            />
          </View>
          <View style={styles.equalAlginView}>
            <InterSemiBold
              style={styles.label}
              name={
                tab === 'Service Requests' || tab === 'Fund Switching'
                  ? 'Service Description'
                  : tab === 'Complaints'
                  ? 'Complaint Description'
                  : 'Appointment Date'
              }
            />
            <InterRegular
              style={styles.value}
              name={
                tab === 'Service Requests' || tab === 'Fund Switching'
                  ? serviceType
                  : tab === 'Complaints'
                  ? complaintDescription
                  : appointmentDate
              }
            />
          </View>
        </View>
      )}
      {tab !== 'Appointments' && (
        <View style={[styles.equalAlginView, styles.marginTop]}>
          <InterSemiBold style={styles.label} name={'Date'} />
          <InterRegular style={styles.value} name={createdOn} />
        </View>
      )}
    </View>
  );
};
export default SingleRequestLog;

const styles = StyleSheet.create({
  detailsView: {
    paddingVertical: vh * 1.5,
    paddingHorizontal: vw * 3,
    marginTop: vh * 2,
    borderRadius: vw * 2,
    backgroundColor: COLORS.white,
    shadowColor: COLORS.pureBlack,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  statusView: {
    alignSelf: 'flex-end',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: vw * 3,
    width: vw * 23,
    height: vh * 3.5,
  },
  statusText: {
    color: COLORS.white,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
  },
  equalAlginView: {
    width: '50%',
  },
  label: {
    fontSize: vh * 1.6,
    textAlign: 'left',
  },
  value: {
    marginTop: vh * 0.5,
    textAlign: 'left',
  },
  marginTop: {
    marginTop: vh * 1.5,
  },
});
