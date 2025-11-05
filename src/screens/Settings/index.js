import React from 'react';
import SettingView from '../../views/SettingsView';
import useSettingViewModel from '../../viewmodels/useSettingViewModel';

const Settings = () => {
  const {states, functions} = useSettingViewModel();
  const {data, switchValue, loading} = states;
  const {onPressItem, onToggle} = functions;
  return (
    <SettingView
      switchValue={switchValue}
      onPressItem={onPressItem}
      onToggle={onToggle}
      data={data}
      loading={loading}
    />
  );
};
export default Settings;
