import React from 'react';
import {
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  FlatList,
  ImageBackground,
} from 'react-native';
import {InterBold, InterRegular, InterSemiBold} from '../../../components';
import PolicyDetailsModal from '../../../components/modals/PolicyDetailsModal';
import {COLORS} from '../../../utils';
import styles from './styles';
import {icons, images} from '../../../assets';

const PoliciesView = ({
  loading,
  policiesData,
  summaryData,
  selectedPolicy,
  modalVisible,
  onViewDetails,
  onCloseModal,
}) => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={images.header}
        style={styles.header}
        imageStyle={styles.headerBackground}>
        <View style={styles.headerContent}>
          <View style={styles.titleContainer}>
            <View style={styles.iconContainer}>
              <Image source={icons.generalPolicies} style={styles.headerIcon} />
            </View>
            <InterSemiBold name={'My Policies'} style={styles.headerTitle} />
          </View>
          <TouchableOpacity>
            <Image
              source={icons.generalNotifications}
              style={styles.notificationIcon}
            />
          </TouchableOpacity>
        </View>
      </ImageBackground>

      <ScrollView style={styles.scrollContainer}>
        <FlatList
          data={[
            {
              icon: icons.documents,
              label: 'Total Policies',
              value: `${summaryData?.totalPolicies || 0} Active Policies`,
            },
            {
              icon: icons.dollarIcon,
              label: 'Total Premiums Paid',
              value: summaryData?.totalPremiumsPaid || 'PKR 0',
            },
            {
              icon: icons.calender,
              label: 'Next Renewal',
              value: summaryData?.nextRenewal || 'N/A',
            },
          ]}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item}) => (
            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Image source={item.icon} style={styles.summaryIcon} />
                <View style={styles.summaryTextContainer}>
                  <InterRegular style={styles.summaryLabel} name={item.label} />
                  <InterBold style={styles.summaryValue} name={item.value} />
                </View>
              </View>
            </View>
          )}
          contentContainerStyle={styles.summaryContainer}
        />

        <View style={styles.policiesContainer}>
          {policiesData?.map((policy, index) => (
            <View key={policy.id} style={styles.policyCard}>
              <View style={styles.policyHeader}>
                <View style={styles.policyIconContainer}>
                  <View
                    style={[
                      styles.policyIconBg,
                      {backgroundColor: policy.iconBg},
                    ]}>
                    <Image
                      source={icons[policy.icon]}
                      style={styles.policyIcon}
                    />
                  </View>
                  <View style={styles.policyInfo}>
                    <InterBold style={styles.policyType} name={policy.type} />
                    <InterRegular
                      style={styles.policyNumber}
                      name={policy.policyNumber}
                    />
                  </View>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    {backgroundColor: policy.statusColor},
                  ]}>
                  <InterRegular
                    style={styles.statusText}
                    name={policy.status}
                  />
                </View>
              </View>

              <View style={styles.policyDetails}>
                <View style={styles.detailRow}>
                  <InterRegular
                    style={styles.detailLabel}
                    name={'Coverage Period'}
                  />
                  <InterSemiBold
                    style={styles.detailValue}
                    name={policy.coveragePeriod}
                  />
                </View>
                <View style={styles.detailRow}>
                  <InterRegular
                    style={styles.detailLabel}
                    name={'Premium Amount'}
                  />
                  <InterSemiBold
                    style={styles.detailValue}
                    name={policy.premiumAmount}
                  />
                </View>
                <View style={styles.detailRow}>
                  <InterRegular
                    style={styles.detailLabel}
                    name={'Renewal Date'}
                  />
                  <InterSemiBold
                    style={styles.detailValue}
                    name={policy.renewalDate}
                  />
                </View>
              </View>

              <View style={styles.policyActions}>
                <TouchableOpacity
                  style={styles.viewDetailsButton}
                  onPress={() => onViewDetails(policy)}>
                  <InterRegular
                    style={styles.viewDetailsText}
                    name={'View Details'}
                  />
                </TouchableOpacity>
                <TouchableOpacity style={styles.downloadButton}>
                  <Image source={icons.download} style={styles.downloadIcon} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <PolicyDetailsModal
        visible={modalVisible}
        onClose={onCloseModal}
        policy={selectedPolicy}
      />
    </View>
  );
};

export default PoliciesView;
