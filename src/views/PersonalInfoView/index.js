import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {InterMedium, InterSemiBold, NoDataView} from '../../components';
import Loader from '../../components/Loader';
import moment from 'moment';

const PersonalInfoView = ({loading, data, selectedPolicyObject}) => {
  return (
    <View style={styles.container}>
      {loading ? (
        <Loader />
      ) : !data ? (
        <NoDataView />
      ) : (
        <View style={styles.detailsView}>
          <View style={styles.row}>
            <InterSemiBold style={styles.labelText} name={'Owner Name:'} />
            <InterMedium
              name={data?.policyOwnerName ?? '-'}
              style={[styles.labelText, styles.valueText]}
            />
          </View>
          <View style={styles.row}>
            <InterSemiBold style={styles.labelText} name={'Owner CNIC:'} />
            <InterMedium
              name={data?.ownerCnic ?? '-'}
              style={[styles.labelText, styles.valueText]}
            />
          </View>
          <View style={styles.row}>
            <InterSemiBold
              style={styles.labelText}
              name={
                selectedPolicyObject?.company == 'Takaful'
                  ? 'Covered Person Name:'
                  : 'Insured Name:'
              }
            />
            <InterMedium
              name={data?.policyInsureName ?? '-'}
              style={[styles.labelText, styles.valueText]}
            />
          </View>
          <View style={styles.row}>
            <InterSemiBold
              style={styles.labelText}
              name={
                selectedPolicyObject?.company == 'Takaful'
                  ? 'Covered Person CNIC:'
                  : 'Insured CNIC:'
              }
            />
            <InterMedium
              name={data?.insureCnic ?? '-'}
              style={[styles.labelText, styles.valueText]}
            />
          </View>
          <View style={styles.row}>
            <InterSemiBold style={styles.labelText} name={'Email ID:'} />
            <InterMedium
              name={data?.clientEmailAddress ?? '-'}
              style={[styles.labelText, styles.valueText]}
            />
          </View>
          <View style={styles.row}>
            <InterSemiBold style={styles.labelText} name={'Mobile Number:'} />
            <InterMedium
              name={data?.mobileNumber ?? '-'}
              style={[styles.labelText, styles.valueText]}
            />
          </View>
          <View style={styles.row}>
            <InterSemiBold style={styles.labelText} name={'Gender:'} />
            <InterMedium
              name={data?.gender ?? '-'}
              style={[styles.labelText, styles.valueText]}
            />
          </View>
          <View style={styles.row}>
            <InterSemiBold style={styles.labelText} name={'Date of Birth:'} />
            <InterMedium
              name={
                data?.dateOfBirth
                  ? moment(data?.dateOfBirth, 'YYYY-MM-DD').format('DD/MM/YYYY')
                  : '-'
              }
              style={[styles.labelText, styles.valueText]}
            />
          </View>
          <View style={styles.row}>
            <InterSemiBold style={styles.labelText} name={'Address:'} />
            <InterMedium
              name={` ${data?.address01 ?? ''} ${data?.address02 ?? ''} ${
                data?.address03 ?? ''
              }`}
              style={[styles.labelText, styles.valueText]}
            />
          </View>
          <View style={styles.row}>
            <InterSemiBold style={styles.labelText} name={'City:'} />
            <InterMedium
              name={data?.city ?? '-'}
              style={[styles.labelText, styles.valueText]}
            />
          </View>
          <View style={styles.row}>
            <InterSemiBold style={styles.labelText} name={'Province:'} />
            <InterMedium
              name={data?.province ?? '--'}
              style={[styles.labelText, styles.valueText]}
            />
          </View>
          <View style={styles.row}>
            <InterSemiBold style={styles.labelText} name={'Country:'} />
            <InterMedium
              name={data?.country ?? '--'}
              style={[styles.labelText, styles.valueText]}
            />
          </View>
        </View>
      )}
    </View>
  );
};
export default PersonalInfoView;
