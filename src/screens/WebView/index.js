import React from 'react';
import AppWebView from '../../views/WebView';
import useWebViewModel from '../../viewmodels/useWebViewModel';

const WebView = ({route, navigation}) => {
  const {functions, states} = useWebViewModel({route, navigation});
  const {onNavigate, onLoadEnd} = functions;
  const {loading} = states;
  const {link} = route?.params || {};
  return (
    <AppWebView
      onLoadEnd={onLoadEnd}
      loading={loading}
      onNavigate={onNavigate}
      link={link}
    />
  );
};
export default WebView;
