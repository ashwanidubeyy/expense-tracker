import React, {useEffect} from 'react';
import {Platform, StatusBar} from 'react-native';
import {Provider} from 'react-redux';
import AppNavigator from './src/navigation/AppNavigator';
import {initDatabase} from './src/services/database';
import {store} from './src/store';
import {COLORS} from './src/theme/colors';
import {subscribeToPaymentNotifications} from './src/native/notificationCapture';
import {useLedgerRefresh} from './src/hooks/useLedgerRefresh';

const Bootstrap = () => {
  const refresh = useLedgerRefresh();

  useEffect(() => {
    initDatabase();
    refresh();
    const unsubscribe =
      Platform.OS === 'android'
        ? subscribeToPaymentNotifications(refresh)
        : undefined;
    return () => {
      unsubscribe?.();
    };
  }, [refresh]);

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.BACKGROUND} />
      <AppNavigator />
    </>
  );
};

const App = () => (
  <Provider store={store}>
    <Bootstrap />
  </Provider>
);

export default App;