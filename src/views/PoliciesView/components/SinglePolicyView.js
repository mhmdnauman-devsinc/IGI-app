import React from 'react';
import {ImageBackground, View} from 'react-native';
import {images} from '../../../assets';
import styles from '../styles';
import {InterBold, InterSemiBold} from '../../../components';

const SinglePolicyView = ({
  name,
  next,
  policyNo,
  coverage,
  dueDate,
  terms,
  isDateSame,
  productName,
  company,
}) => {
  return (
    <ImageBackground
      imageStyle={styles.borderRadius}
      style={styles.policyBackground}
      source={images.policyBackground}>
      <View style={styles.policyContentContainer}>
        <View style={styles.row}>
          <InterBold style={styles.policyName} name={productName} />
          {/* <View style={styles.whiteBackground}>
            <Image style={styles.igiLogo} source={images.igiLogo} />
          </View> */}
        </View>
        <InterSemiBold
          style={styles.heading}
          name={company === 'Takaful' ? 'Member' : 'Policy Insured'}
        />
        <InterBold style={styles.value} name={name} />
        <View style={styles.spaceBetweenRow}>
          <View style={styles.distributedWidth}>
            <InterSemiBold
              style={styles.heading}
              name={
                company === 'Takaful'
                  ? 'Basic Sum Covered'
                  : 'Basic Face Amount'
              }
            />
            <InterBold style={styles.value} name={coverage} />
          </View>
          {!isDateSame && (
            <View style={styles.distributedWidth}>
              <InterSemiBold
                style={styles.heading}
                name={
                  company == 'Takaful' ? 'Next Contribution' : 'Next Premium'
                }
              />
              <InterBold style={styles.value} name={next} />
            </View>
          )}
          <View style={styles.distributedWidth}>
            <InterSemiBold
              style={styles.heading}
              name={company == 'Takaful' ? 'Membership No' : 'Policy No'}
            />
            <InterBold style={styles.value} name={policyNo} />
          </View>
        </View>
        <View style={styles.spaceBetweenRow}>
          <View style={styles.distributedWidth}>
            <InterSemiBold style={styles.heading} name="Term" />
            <InterBold style={styles.value} name={terms} />
          </View>
          {!isDateSame && (
            <View style={styles.distributedWidth}>
              <InterSemiBold style={styles.heading} name="Due Date" />
              <InterBold style={styles.value} name={dueDate} />
            </View>
          )}
        </View>
      </View>
    </ImageBackground>
  );
};
export default SinglePolicyView;
