import React, {useCallback} from 'react';
import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {SingleNotificationView} from './components';
import {InterRegular, NoDataView} from '../../components';
import {icons} from '../../assets';
import Loader from '../../components/Loader';
import moment from 'moment';

const NotificationView = ({
  data,
  onEndReached,
  loading,
  markAllAsRead,
  unreadNotification,
  onPressMarkRead,
  selectedNotifiaction,
  markLoading,
}) => {
  const renderItem = ({item, index}) => (
    <SingleNotificationView
      createdAt={moment(item?.createdOn, 'YYYY-MM-DD').format('DD MMM YYYY')}
      body={item?.message}
      isIcon={item?.isIcon}
      title={item?.title}
      fileName={item?.fileName}
      key={index}
      onPressMarkRead={() => onPressMarkRead(item?.id)}
      isRead={item?.isRead}
      id={item?.id}
      markLoading={markLoading}
      selectedNotifiaction={selectedNotifiaction}
    />
  );

  const ListHeaderComponent =
    unreadNotification > 0 &&
    useCallback(() => {
      return (
        <TouchableOpacity onPress={markAllAsRead} style={styles.row}>
          <InterRegular style={styles.markAsRead} name="Mark all as read" />
          <View style={styles.smallCircle}>
            <Image style={styles.tickIcon} source={icons.tick} />
          </View>
        </TouchableOpacity>
      );
    }, []);

  const ListFooterComponent = () => loading && <Loader />;

  return (
    <View style={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={ListHeaderComponent}
        key={'notifications'}
        ListEmptyComponent={!loading && NoDataView}
        renderItem={renderItem}
        data={data}
        keyExtractor={(item, index) => index.toString()}
        onEndReachedThreshold={0.1}
        onEndReached={onEndReached}
        ListFooterComponent={ListFooterComponent}
      />
    </View>
  );
};

export default NotificationView;
