import React, {useEffect, useState} from 'react';
import {Platform, StatusBar} from 'react-native';
import RootGestureView from './src/components/RootGestureView';
import AppLoading from './src/components/AppLoading';
import {Provider} from 'react-redux';
import AppNavigator from './src/navigation/AppNavigator';
import {initStorage} from './src/services/storage';
import {store} from './src/store';
import {COLORS} from './src/theme/colors';
import {subscribeToPaymentNotifications} from './src/native/notificationCapture';
import {useLedgerRefresh} from './src/hooks/useLedgerRefresh';

const Bootstrap = () => {
  const refresh = useLedgerRefresh();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initStorage()
      .then(() => {
        setReady(true);
        refresh();
      })
      .catch(() => {
        setReady(true);
        refresh();
      });
    const unsubscribe =
      Platform.OS === 'android'
        ? subscribeToPaymentNotifications(refresh)
        : undefined;
    return () => {
      unsubscribe?.();
    };
  }, [refresh]);

  if (!ready) {
    return <AppLoading />;
  }

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.BACKGROUND} />
      <AppNavigator />
    </>
  );
};

const App = () => (
  <RootGestureView>
    <Provider store={store}>
      <Bootstrap />
    </Provider>
  </RootGestureView>
);

export default App;