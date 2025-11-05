import React from 'react';
import {View} from 'react-native';
import {InterBold, InterMedium, InterSemiBold} from '../../../components';
import styles from '../styles';

const SingleBeneficiaryView = ({
  name,
  relation,
  gender,
  dob,
  cnic,
  contact,
  share,
  index,
  companyType,
  systemName,
}) => {
  return (
    <>
      <InterBold
        style={styles.heading}
        name={`Beneficiary ${index}`.toUpperCase()}
      />
      <View style={styles.detailsView}>
        <View style={styles.row}>
          <InterSemiBold style={styles.labelText} name={'Name:'} />
          <InterMedium name={name} style={styles.labelText} />
        </View>
        {systemName !== 'OLAS' && (
          <View style={styles.row}>
            <InterSemiBold style={styles.labelText} name={'CNIC Number:'} />
            <InterMedium name={cnic} style={styles.labelText} />
          </View>
        )}
        {systemName !== 'OLAS' && (
          <View style={styles.row}>
            <InterSemiBold style={styles.labelText} name={'Contact Number:'} />
            <InterMedium name={contact} style={styles.labelText} />
          </View>
        )}
        <View style={styles.row}>
          <InterSemiBold style={styles.labelText} name={'Date of Birth:'} />
          <InterMedium name={dob} style={styles.labelText} />
        </View>
        <View style={styles.row}>
          <InterSemiBold style={styles.labelText} name={'Gender:'} />
          <InterMedium name={gender} style={styles.labelText} />
        </View>
        <View style={styles.row}>
          <InterSemiBold
            style={styles.labelText}
            name={
              companyType == 'Takaful'
                ? 'Relation with \nCovered Person'
                : 'Relation with \nInsured:'
            }
          />
          <InterMedium name={relation} style={styles.labelText} />
        </View>
        <View style={styles.row}>
          <InterSemiBold
            style={styles.labelText}
            name={'Share percentage \n out of 100:'}
          />
          <InterMedium name={share} style={styles.labelText} />
        </View>
      </View>
    </>
  );
};
export default SingleBeneficiaryView;
