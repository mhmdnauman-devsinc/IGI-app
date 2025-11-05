import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {icons, images} from '../../assets';
import {InterBold, InterRegular} from '../../components';
import Loader from '../../components/Loader';
import {COLORS} from '../../utils';

const ProfileView = ({
  data,
  loading,
  name,
  email,
  user,
  uploadLoading,
  promptImageOrCamera,
  onPressRemoveImage,
  removeLoading,
}) => {
  return (
    <View style={styles.container}>
      {loading ? (
        <Loader />
      ) : (
        <>
          <View style={styles.profileView}>
            <Image
              style={styles.profileImage}
              source={
                user?.profileImage
                  ? {uri: user?.profileImage}
                  : images.userPlaceholder
              }
            />

            <TouchableOpacity
              onPress={promptImageOrCamera}
              disabled={uploadLoading}
              style={styles.circleView}>
              {uploadLoading ? (
                <Loader color={COLORS.white} size={'small'} />
              ) : (
                <Image style={styles.cameraIcon} source={icons.camera} />
              )}
            </TouchableOpacity>
          </View>
          <InterBold style={styles.userName} name={name} />
          {user?.profileImage &&
            (removeLoading ? (
              <Loader size={'small'} />
            ) : (
              <TouchableOpacity
                onPress={onPressRemoveImage}
                style={styles.removeProfileButton}>
                <InterRegular
                  style={styles.removeImageText}
                  name={'Remove Profile Image'}
                />
              </TouchableOpacity>
            ))}
          <InterRegular style={styles.userEmail} name={email} />
          {data?.map((row, index) => (
            <View style={styles.row} key={index}>
              <View style={styles.simpleRow}>
                <InterBold style={styles.labelText} name={row?.label + ':'} />
                <InterRegular style={styles.valueText} name={row?.value} />
              </View>
            </View>
          ))}
        </>
      )}
    </View>
  );
};

export default ProfileView;
