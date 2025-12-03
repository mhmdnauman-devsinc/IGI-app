import React from 'react';
import {
  ImageBackground,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  Linking,
} from 'react-native';
import {images, icons} from '../../../assets';
import {InterBold, InterRegular, InterSemiBold} from '../../../components';
import {vw} from '../../../utils';
import styles from './styles';

const HomeView = ({
  userName,
  userFullName,
  cnicNumber,
  email,
  activePoliciesCount,
  selectedPolicyPremium,
  selectedPolicySumInsured,
  agentName,
  contributionAmount,
  selectedTab,
  onTabChange,
  showDropdown,
  setShowDropdown,
  selectedPolicyName,
  setSelectedPolicyName,
  policyOptions,
  handleAutoInsurance,
  handleCustomerSupport,
  handleNetworkHospitals,
  handleInviteFriend,
}) => {
  const productsData = [
    {
      id: 1,
      icon: icons.autoIcon,
      title: 'Auto Insurance',
      bgColor: '#0D4A8A15',
      onPress: handleAutoInsurance,
    },
    {
      id: 2,
      icon: icons.personalIcon,
      title: 'Personal Accident',
      bgColor: '#D8498315',
      onPress: () => console.log('Personal Accident pressed'),
    },
    {
      id: 3,
      icon: icons.travelIcon,
      title: 'Travel Insurance',
      bgColor: '#00A79D15',
      onPress: () => console.log('Travel Insurance pressed'),
    },
    {
      id: 4,
      icon: icons.homeIcon,
      title: 'Home Insurance',
      bgColor: '#0D4A8A15',
      onPress: () => console.log('Home Insurance pressed'),
    },
    {
      id: 5,
      icon: icons.marineIcon,
      title: 'Marine Insurance',
      bgColor: '#00A79D15',
      onPress: () => console.log('Marine Insurance pressed'),
    },
    {
      id: 6,
      icon: icons.moreIcon,
      title: 'More',
      bgColor: '#008FD533',
      onPress: () => console.log('More Products pressed'),
    },
  ];

  const servicesData = [
    {
      id: 1,
      icon: icons.paymentIcon,
      title: 'Online Payment',
      desc: 'Pay online quickly',
      bgColor: '#008FD515',
      onPress: () => console.log('Online Payment pressed'),
    },
    {
      id: 2,
      icon: icons.contributionIcon,
      title: 'Contribution/Premium History',
      desc: 'View contributions',
      bgColor: '#00A79D15',
      onPress: () => console.log('Contribution History pressed'),
    },
    {
      id: 3,
      icon: icons.discountIcon,
      title: 'Discount & Offers',
      desc: 'Get discount and offers',
      bgColor: '#D8498315',
      onPress: () => console.log('Discount & Offers pressed'),
    },
    {
      id: 4,
      icon: icons.vitalityLifeIcon,
      title: 'Vitality life',
      desc: 'Health & wellness',
      bgColor: '#008FD515',
      onPress: () => {
        const url =
          Platform.OS === 'ios'
            ? 'https://apps.apple.com/pk/app/igi-life-vitality/id1398273780'
            : 'https://play.google.com/store/apps/details?id=com.vitalityactive.igi&pcampaignid=web_share';
        Linking.openURL(url).catch(err =>
          console.error('Failed to open store url', err),
        );
      },
    },
    {
      id: 5,
      icon: icons.claimIcon,
      title: 'Claim Management',
      desc: 'Manage claims',
      bgColor: '#00A79D15',
      onPress: () => console.log('Claim Management pressed'),
    },
    {
      id: 6,
      icon: icons.customerSupportIcon,
      title: 'Customer support',
      desc: 'Get support',
      bgColor: '#D8498315',
      onPress: handleCustomerSupport,
    },
    {
      id: 7,
      icon: icons.friends,
      title: 'Invite a friend',
      desc: 'Invite friend to IGI',
      bgColor: '#EBF0F5',
      onPress: handleInviteFriend,
    },
    {
      id: 8,
      icon: icons.hospital,
      title: 'Network Hospitals',
      desc: 'Find partner hospitals',
      bgColor: '#FCF0F5',
      onPress: handleNetworkHospitals,
    },
    {
      id: 9,
      icon: icons.network,
      title: 'Panel Workshops',
      desc: 'Find panel workshops',
      bgColor: '#EAF6FC',
      onPress: handleNetworkHospitals,
    },
  ];
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <ImageBackground
        style={styles.homeHeader}
        imageStyle={styles.headerBackgroundImage}
        source={images.header}>
        <View style={styles.spacingView}>
          <View style={styles.welcomeRow}>
            <View style={styles.welcomeContainer}>
              <View style={styles.welcomeTextContainer}>
                <View style={styles.welcomeTextRow}>
                  <InterBold
                    style={styles.welcomeText}
                    name={'Welcome Back,'}
                  />
                  <InterBold
                    numberOfLines={2}
                    style={styles.userNameText}
                    name={userName || '--'}
                  />
                </View>
                <View style={styles.activeContainer}>
                  <View style={styles.greenDot} />
                  <InterRegular style={styles.activeText} name={'Active'} />
                </View>
              </View>
            </View>
            <View style={styles.horizontalLine} />
          </View>

          <View style={styles.detailsRow}>
            <View style={styles.column}>
              <View style={styles.infoItem}>
                <InterSemiBold
                  style={styles.labelText}
                  name={'Customer Name'}
                />
                <InterRegular
                  numberOfLines={2}
                  style={styles.valueText}
                  name={userFullName || '--'}
                />
              </View>
              <View style={styles.infoItem}>
                <InterSemiBold style={styles.labelText} name={'CNIC Number'} />
                <InterRegular
                  style={styles.valueText}
                  name={cnicNumber || '--'}
                />
              </View>
              <View style={styles.infoItem}>
                <InterSemiBold
                  style={styles.labelText}
                  name={'Active Policies'}
                />
                <InterRegular
                  style={styles.valueText}
                  name={activePoliciesCount?.toString() || '0'}
                />
              </View>
            </View>

            <View style={styles.column}>
              <View style={styles.infoItem}>
                <InterSemiBold style={styles.labelText} name={'Agent Name'} />
                <InterRegular
                  numberOfLines={2}
                  style={styles.valueText}
                  name={agentName || '--'}
                />
              </View>
              <View style={styles.infoItem}>
                <InterSemiBold style={styles.labelText} name={'Email'} />
                <InterRegular
                  numberOfLines={2}
                  style={styles.valueText}
                  name={email?.toLowerCase() || '--'}
                />
              </View>
              <View style={styles.infoItem}>
                <InterSemiBold
                  style={styles.labelText}
                  name={'Contribution Amount'}
                />
                <InterRegular
                  style={styles.valueText}
                  name={contributionAmount || 'PKR 0'}
                />
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>

      <View style={styles.dropdownContainer}>
        <TouchableOpacity
          style={styles.policyCard}
          onPress={() => setShowDropdown(!showDropdown)}>
          <View style={styles.policyIconContainer}>
            <Image
              source={icons.vitalityLifeIcon}
              style={{width: vw * 6, height: vw * 6}}
            />
          </View>
          <View style={styles.policyTextContainer}>
            <InterRegular
              style={styles.policyLabelText}
              name={'Selected Policy'}
            />
            <InterRegular
              style={styles.policyNameText}
              name={selectedPolicyName || 'No Policy Selected'}
            />
          </View>
          <Image
            source={showDropdown ? icons.arrowUp : icons.arrowDown}
            style={{width: vw * 4, height: vw * 4}}
          />
        </TouchableOpacity>

        {showDropdown && (
          <View style={styles.dropdown}>
            {policyOptions.map((policy, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dropdownItem,
                  index === policyOptions.length - 1 && styles.dropdownItemLast,
                ]}
                onPress={() => {
                  setSelectedPolicyName(policy);
                  setShowDropdown(false);
                }}>
                <InterRegular style={styles.dropdownItemText} name={policy} />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <View style={styles.summaryCardsContainer}>
        <View style={styles.summaryCard}>
          <View style={styles.sheildIconContainer}>
            <Image
              source={icons.sheildIcon}
              style={{width: vw * 6, height: vw * 6}}
            />
          </View>
          <InterRegular
            style={styles.summaryLabelText}
            name={'Basic Sum Covered'}
          />
          <InterBold
            style={styles.summaryValueText}
            name={`PKR ${selectedPolicySumInsured?.toLocaleString() || '0'}`}
          />
          <InterRegular
            style={styles.summaryDescText}
            name={'Coverage amount'}
          />
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.amountIconContainer}>
            <Image
              source={icons.dollarIcon}
              style={{width: vw * 6, height: vw * 6}}
            />
          </View>
          <InterRegular
            style={styles.summaryLabelText}
            name={'Premium Value'}
          />
          <InterBold
            style={styles.summaryValueText}
            name={`PKR ${selectedPolicyPremium?.toLocaleString() || '0'}`}
          />
          <InterRegular style={styles.summaryDescText} name={'Annual'} />
        </View>
      </View>

      <View style={styles.switcherContainer}>
        <TouchableOpacity
          style={[
            styles.pillButton,
            selectedTab === 'General' ? styles.activePill : styles.inactivePill,
          ]}
          onPress={() => onTabChange('General')}>
          {selectedTab === 'General' ? (
            <ImageBackground
              style={styles.activePillBackground}
              imageStyle={{borderRadius: 21}}
              source={images.header}>
              <InterBold style={styles.activePillText} name={'General'} />
            </ImageBackground>
          ) : (
            <InterBold style={styles.inactivePillText} name={'General'} />
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.pillButton,
            selectedTab === 'Life' ? styles.activePill : styles.inactivePill,
          ]}
          onPress={() => onTabChange('Life')}>
          {selectedTab === 'Life' ? (
            <ImageBackground
              style={styles.activePillBackground}
              imageStyle={{borderRadius: 21}}
              source={images.header}>
              <InterBold style={styles.activePillText} name={'Life'} />
            </ImageBackground>
          ) : (
            <InterBold style={styles.inactivePillText} name={'Life'} />
          )}
        </TouchableOpacity>
      </View>
      <InterSemiBold
        style={styles.switchDescriptionText}
        name={'Switch to Life policies & services'}
      />

      <View style={styles.sectionContainer}>
        <InterBold style={styles.sectionTitle} name={'Products'} />
        <View style={styles.gridContainer}>
          {productsData.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.gridCard}
              onPress={item.onPress}>
              <View
                style={[
                  styles.gridIconContainer,
                  {backgroundColor: item.bgColor},
                ]}>
                <Image
                  source={item.icon}
                  style={{width: vw * 6, height: vw * 6}}
                />
              </View>
              <InterSemiBold style={styles.gridCardTitle} name={item.title} />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.sectionContainer}>
        <InterBold style={styles.sectionTitle} name={'Services'} />
        <View style={styles.gridContainer}>
          {servicesData.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.gridCard}
              onPress={item.onPress}>
              <View
                style={[
                  styles.gridIconContainer,
                  {backgroundColor: item.bgColor},
                ]}>
                <Image
                  source={item.icon}
                  style={{width: vw * 6, height: vw * 6}}
                />
              </View>
              <InterSemiBold style={styles.gridCardTitle} name={item.title} />
              <InterRegular style={styles.gridCardDesc} name={item.desc} />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default HomeView;
