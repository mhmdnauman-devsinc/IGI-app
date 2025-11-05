import React from 'react';
import NotificationView from '../../views/NotificationView';
import useNotificationsViewModel from '../../viewmodels/useNotificationViewModel';

const Notifications = () => {
  const {states, functions} = useNotificationsViewModel();
  const {data, loading, unreadNotification, selectedNotifiaction, markLoading} =
    states;
  const {onEndReached, markAllAsRead, onPressMarkRead} = functions;
  return (
    <NotificationView
      loading={loading}
      onEndReached={onEndReached}
      markAllAsRead={markAllAsRead}
      data={data}
      onPressMarkRead={onPressMarkRead}
      markLoading={markLoading}
      selectedNotifiaction={selectedNotifiaction}
      unreadNotification={unreadNotification}
    />
  );
};

export default Notifications;
