import React from 'react';
import {Image, View, TouchableOpacity, Switch} from 'react-native';
import styles from './styles';
import {InterBold, InterRegular} from '../../components';
import {icons} from '../../assets';
import {COLORS} from '../../utils';
import FullScreenLoader from '../../components/FullScreenLoader';

const SettingView = ({data, onPressItem, switchValue, onToggle, loading}) => {
  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        {data?.map((row, index) => (
          <TouchableOpacity
            onPress={() => onPressItem(row?.route)}
            style={styles.row}
            key={index}>
            <View style={styles.centeredView}>
              <Image style={styles.icon} source={row?.icon} />
            </View>
            <View style={styles.leftView}>
              <InterBold style={styles.name} name={row?.name} />
              <InterRegular
                style={styles.description}
                name={row?.description}
              />
            </View>
            {row?.showSwitch ? (
              <Switch
                onValueChange={onToggle}
                value={switchValue}
                thumbColor={COLORS.lightBlue}
                trackColor={{
                  false: COLORS.settingTextColor,
                  true: COLORS.trueColor,
                }}
              />
            ) : (
              <Image style={styles.arrowRight} source={icons.arrowRight} />
            )}
          </TouchableOpacity>
        ))}
      </View>
      <FullScreenLoader loading={loading} />
    </View>
  );
};
export default SettingView;
