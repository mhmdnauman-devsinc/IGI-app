import React from 'react';
import {View, Modal, TouchableOpacity, ScrollView, Image} from 'react-native';
import {InterBold, InterRegular, InterSemiBold} from '../index';
import {vw, vh, COLORS} from '../../utils';
import {icons} from '../../assets';

const PolicyDetailsModal = ({visible, onClose, policy}) => {
  if (!policy) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <InterBold style={styles.title} name={'Policy Details'} />
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Image source={icons.close} style={styles.closeIcon} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content}>
            <View style={styles.policyHeader}>
              <InterBold style={styles.policyType} name={policy.type} />
              <View style={[styles.statusBadge, {backgroundColor: policy.statusColor}]}>
                <InterRegular style={styles.statusText} name={policy.status} />
              </View>
            </View>
            <InterRegular style={styles.policyNumber} name={policy.policyNumber} />

            <View style={styles.section}>
              <InterBold style={styles.sectionTitle} name={'Coverage Details'} />
              
              <View style={styles.detailRow}>
                <InterRegular style={styles.detailLabel} name={'Sum Assured'} />
                <InterSemiBold style={styles.detailValue} name={`PKR ${policy.sumInsured?.toLocaleString() || 'N/A'}`} />
              </View>
              
              <View style={styles.detailRow}>
                <InterRegular style={styles.detailLabel} name={'Premium Frequency'} />
                <InterSemiBold style={styles.detailValue} name={'Annual'} />
              </View>
              
              <View style={styles.detailRow}>
                <InterRegular style={styles.detailLabel} name={'Source System'} />
                <InterSemiBold style={styles.detailValue} name={policy.sourceSystem || 'N/A'} />
              </View>
              
              <View style={styles.detailRow}>
                <InterRegular style={styles.detailLabel} name={'Next Due Date'} />
                <InterSemiBold style={styles.detailValue} name={policy.renewalDate?.replace('Renews on ', '') || 'N/A'} />
              </View>
              
              <View style={styles.detailRow}>
                <InterRegular style={styles.detailLabel} name={'Coverage Period'} />
                <InterSemiBold style={styles.detailValue} name={policy.coveragePeriod} />
              </View>
              
              <View style={styles.detailRow}>
                <InterRegular style={styles.detailLabel} name={'Premium Amount'} />
                <InterSemiBold style={styles.detailValue} name={policy.premiumAmount} />
              </View>
            </View>

            <TouchableOpacity style={styles.downloadButton}>
              <Image source={icons.download} style={styles.downloadIcon} />
              <InterSemiBold style={styles.downloadText} name={'Download Policy Document'} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.downloadButton}>
              <Image source={icons.download} style={styles.downloadIcon} />
              <InterSemiBold style={styles.downloadText} name={'Download Payment Receipt'} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactButton}>
              <Image source={icons.phone} style={styles.contactIcon} />
              <InterBold style={styles.contactText} name={'Contact Advisor'} />
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = {
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: vw * 6,
    borderTopRightRadius: vw * 6,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: vw * 4,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  title: {
    fontSize: vh * 2.2,
    color: COLORS.black,
  },
  closeButton: {
    padding: vw * 2,
  },
  closeIcon: {
    width: vw * 5,
    height: vw * 5,
    resizeMode: 'contain',
    tintColor: COLORS.gray,
  },
  content: {
    padding: vw * 4,
  },
  policyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vh * 1,
  },
  policyType: {
    fontSize: vh * 2,
    color: COLORS.black,
  },
  statusBadge: {
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 0.5,
    borderRadius: vw * 2,
  },
  statusText: {
    fontSize: vh * 1.2,
    color: COLORS.white,
  },
  policyNumber: {
    fontSize: vh * 1.4,
    color: COLORS.gray,
    marginBottom: vh * 3,
  },
  section: {
    marginBottom: vh * 3,
  },
  sectionTitle: {
    fontSize: vh * 1.8,
    color: COLORS.black,
    marginBottom: vh * 2,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: vh * 1.5,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  detailLabel: {
    fontSize: vh * 1.4,
    color: COLORS.gray,
    flex: 1,
  },
  detailValue: {
    fontSize: vh * 1.4,
    color: COLORS.black,
    textAlign: 'right',
    flex: 1,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: vw * 3,
    padding: vw * 4,
    marginBottom: vh * 2,
  },
  downloadIcon: {
    width: vw * 5,
    height: vw * 5,
    resizeMode: 'contain',
    tintColor: COLORS.gray,
    marginRight: vw * 3,
  },
  downloadText: {
    fontSize: vh * 1.6,
    color: COLORS.black,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2196F3',
    borderRadius: vw * 3,
    padding: vw * 4,
    marginTop: vh * 2,
  },
  contactIcon: {
    width: vw * 5,
    height: vw * 5,
    resizeMode: 'contain',
    tintColor: COLORS.white,
    marginRight: vw * 2,
  },
  contactText: {
    fontSize: vh * 1.6,
    color: COLORS.white,
  },
};

export default PolicyDetailsModal;