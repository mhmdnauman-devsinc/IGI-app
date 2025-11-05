import React from 'react';
import {WebView} from 'react-native-webview';
import Loader from '../../components/Loader';

const AppWebView = ({link, onNavigate, loading, onLoadEnd}) => {
  return (
    <>
      {loading && <Loader />}
      <WebView
        onNavigationStateChange={onNavigate}
        scrollEnabled
        onLoadEnd={onLoadEnd}
        source={{
          uri: link,
        }}
        style={{flex: 1}}
      />
    </>
  );
};
export default AppWebView;
