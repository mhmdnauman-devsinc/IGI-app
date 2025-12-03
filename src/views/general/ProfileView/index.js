import React from 'react';
import {View, TouchableOpacity, ScrollView, Image, Switch} from 'react-native';
import {InterBold, InterRegular, InterSemiBold} from '../../../components';
import {vw, vh, COLORS} from '../../../utils';
import styles from './styles';
import {icons, images} from '../../../assets';

const ProfileView = ({
  loading,
  handleLogout,
  notificationEnabled,
  setNotificationEnabled,
  userData,
  policyCounts,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={images.generalLogo} style={styles.logo} />
        <InterBold style={styles.headerTitle} name={'My Profile'} />
        <TouchableOpacity>
          <Image
            source={icons.generalNotifications}
            style={styles.notificationIcon}
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollContainer}>
        <View style={styles.profileCard}>
          <View style={styles.profileImageContainer}>
            <InterBold
              style={styles.profileInitials}
              name={userData?.initials || 'N/A'}
            />
            <View style={styles.cameraIcon}>
              <Image source={icons.camera} style={styles.cameraImage} />
            </View>
          </View>
          <View style={styles.profileInfo}>
            <InterBold
              style={styles.userName}
              name={userData?.fullName || 'User Name'}
            />
            <View style={styles.policyStatus}>
              <View style={styles.activeDot} />
              <InterRegular
                style={styles.policyText}
                name={userData?.policyStatus || 'No Active Policy'}
              />
            </View>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <InterRegular style={styles.editText} name={'Edit'} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <InterBold
            style={styles.sectionTitle}
            name={'Personal Information'}
          />

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.user} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterRegular style={styles.infoLabel} name={'Full Name'} />
              <InterSemiBold
                style={styles.infoValue}
                name={userData?.fullName || 'Not provided'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.card} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterRegular style={styles.infoLabel} name={'CNIC Number'} />
              <InterSemiBold
                style={styles.infoValue}
                name={userData?.cnicNumber || 'Not provided'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.email} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterRegular style={styles.infoLabel} name={'Email Address'} />
              <InterSemiBold
                style={styles.infoValue}
                name={userData?.email || 'Not provided'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.phone} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterRegular style={styles.infoLabel} name={'Contact Number'} />
              <InterSemiBold
                style={styles.infoValue}
                name={userData?.phoneNumber || 'Not provided'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.mapPin} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterRegular style={styles.infoLabel} name={'Address'} />
              <InterSemiBold
                style={styles.infoValue}
                name={userData?.address || 'Not provided'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <InterBold
            style={styles.sectionTitle}
            name={'My Policies & Documents'}
          />

          <View style={styles.policyGrid}>
            <View style={styles.policyItem}>
              <Image source={icons.documents} style={styles.activePolicyIcon} />
              <View style={styles.policyCountContainer}>
                <InterRegular
                  style={styles.policyLabel}
                  name={'Active Policies'}
                />
                <InterBold
                  style={styles.policyCount}
                  name={String(policyCounts?.activePolicies || 0)}
                />
              </View>
            </View>
            <View style={styles.policyItem}>
              <Image source={icons.file} style={styles.documentIcon} />
              <View style={styles.policyCountContainer}>
                <InterRegular
                  style={styles.policyLabel}
                  name={'My Documents'}
                />
                <InterBold
                  style={styles.policyCount}
                  name={String(policyCounts?.documents || 0)}
                />
              </View>
            </View>
            <View style={styles.policyItem}>
              <Image source={icons.carPink} style={styles.motorIcon} />
              <View style={styles.policyCountContainer}>
                <InterRegular
                  style={styles.policyLabel}
                  name={'Motor Insurance'}
                />
                <InterBold
                  style={styles.policyCount}
                  name={String(policyCounts?.motorInsurance || 0)}
                />
              </View>
            </View>
            <View style={styles.policyItem}>
              <Image source={icons.plane} style={styles.travelIcon} />
              <View style={styles.policyCountContainer}>
                <InterRegular
                  style={styles.policyLabel}
                  name={'Travel Insurance'}
                />
                <InterBold
                  style={styles.policyCount}
                  name={String(policyCounts?.travelInsurance || 0)}
                />
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <InterBold style={styles.sectionTitle} name={'App Settings'} />

          <View style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image
                source={icons.generalNotifications}
                style={styles.iconImage}
              />
            </View>
            <View style={styles.settingContent}>
              <InterSemiBold
                style={styles.settingLabel}
                name={'Notification Preferences'}
              />
            </View>
            <Switch
              value={notificationEnabled}
              onValueChange={setNotificationEnabled}
              trackColor={{false: COLORS.lightGray, true: COLORS.pinkButton}}
              thumbColor={COLORS.white}
            />
          </View>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.card} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterSemiBold
                style={styles.settingLabel}
                name={'Saved Payment Methods'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.generalLock} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterSemiBold
                style={styles.settingLabel}
                name={'Change Password'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.globe} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterSemiBold
                style={styles.settingLabel}
                name={'Language & Region'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.accounts} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterSemiBold
                style={styles.settingLabel}
                name={'Linked Accounts'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <InterBold style={styles.sectionTitle} name={'Support & Legal'} />

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.generalSupport} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterSemiBold
                style={styles.settingLabel}
                name={'Contact Support'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.faq} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterSemiBold
                style={styles.settingLabel}
                name={'FAQ / Help Center'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.termsConditions} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterSemiBold
                style={styles.settingLabel}
                name={'Terms & Conditions'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Image source={icons.privacyPolicy} style={styles.iconImage} />
            </View>
            <View style={styles.infoContent}>
              <InterSemiBold
                style={styles.settingLabel}
                name={'Privacy Policy'}
              />
            </View>
            <Image source={icons.arrowRight} style={styles.arrowIcon} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Image source={icons.exit} style={styles.logoutIcon} />
          <InterBold style={styles.logoutText} name={'Log Out'} />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ProfileView;
