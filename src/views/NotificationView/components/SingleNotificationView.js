import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import styles from '../styles';
import {InterBold, InterMedium, InterRegular} from '../../../components';
import {icons} from '../../../assets';
import {COLORS, vh, vw} from '../../../utils';
import Loader from '../../../components/Loader';

const SingleNotificationView = ({
  createdAt,
  body,
  title,
  isIcon,
  fileName,
  isRead,
  onPressMarkRead,
}) => {
  return (
    <TouchableOpacity
      onPress={onPressMarkRead}
      style={[
        styles.singleNotificationView,
        !isRead && {backgroundColor: COLORS.buttonColor + '22'},
      ]}>
      <InterBold style={styles.notificationTitle} name={title} />
      <InterRegular style={styles.notificationBody} name={body} />
      {isIcon && (
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <Image style={styles.attachementIcon} source={icons.attachement} />
          </View>
          <InterBold style={styles.attachementText} name={fileName} />
          <InterMedium
            style={[
              styles.createdAt,
              {marginLeft: vw * 2, marginTop: vh * 0.5},
            ]}
            name={'1mb'}
          />
        </View>
      )}

      <InterMedium style={styles.createdAt} name={createdAt} />
    </TouchableOpacity>
  );
};

export default SingleNotificationView;
