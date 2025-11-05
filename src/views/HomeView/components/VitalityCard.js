import React from 'react';
import {icons} from '../../../assets';
import styles from '../styles';
import {Image, View, TouchableOpacity} from 'react-native';
import {
  InterBold,
  InterMedium,
  InterRegular,
  InterSemiBold,
} from '../../../components';
import {vh} from '../../../utils';

const VitalityCard = ({
  insurerCode,
  vitalityStatus,
  points,
  vitalityAge,
  engagementStatus,
  endDate,
  startDate,
  onBadgePress,
}) => {
  const InfoRow = ({icon, label, value}) => (
    <View style={[styles.simpleRow, styles.infoRow]}>
      <Image source={icon} style={styles.infoIcon} />
      <InterRegular name={label} style={styles.detailsText} />
      <InterSemiBold name={value} style={styles.detailsText} />
    </View>
  );
  return (
    <>
      <View style={styles.row}>
        <View style={styles.simpleRow}>
          <Image source={icons.securityPassword} style={styles.icon} />
          <View>
            <InterRegular name="Insurer Code" style={styles.boxTextSmall} />
            <InterBold name={insurerCode || '--'} style={styles.detailsText} />
          </View>
        </View>
        <View style={styles.simpleRow}>
          <View style={styles.badge}>
            <InterSemiBold name="Vitality Status" />
            <View style={styles.simpleRow}>
              <Image
                source={
                  vitalityStatus === 'Platinum'
                    ? icons.platinum
                    : vitalityStatus === 'Bronze'
                    ? icons.bronze
                    : vitalityStatus === 'Silver'
                    ? icons.silver
                    : icons.gold
                }
                style={styles.badgeIcon}
              />
              <InterBold
                name={vitalityStatus || '-'}
                style={{fontSize: vh * 1.6}}
              />
            </View>
          </View>
        </View>
      </View>

      <InfoRow icon={icons.giveStar} label="Current Points: " value={points} />
      <InfoRow icon={icons.medal} label="Vitality Age: " value={vitalityAge} />
      <InfoRow
        icon={icons.task}
        label="Engagement Status: "
        value={engagementStatus}
      />

      <View style={styles.row}>
        <View style={styles.box}>
          <View style={styles.simpleRow}>
            <Image source={icons.calendarSquare} style={styles.boxIcons} />
            <View style={styles.left}>
              <InterRegular
                name="Vitality Start Date"
                style={styles.boxTextSmall}
              />
              <InterMedium name={startDate} style={styles.detailsText} />
            </View>
          </View>
        </View>
        <View style={styles.box}>
          <View style={styles.simpleRow}>
            <Image source={icons.calendarSquare} style={styles.boxIcons} />
            <View style={styles.left}>
              <InterRegular
                name="Vitality End Date"
                style={styles.boxTextSmall}
              />
              <InterMedium name={endDate} style={styles.detailsText} />
            </View>
          </View>
        </View>
      </View>
      <TouchableOpacity style={styles.centerAlign} onPress={onBadgePress}>
        <Image style={styles.rotateIcon} source={icons.rotate} />
      </TouchableOpacity>
    </>
  );
};

export default VitalityCard;
