import {NativeEventEmitter, NativeModules, Platform} from 'react-native';
import {enqueueFromAlert} from '../services/capture.service';

type NotificationCaptureModule = {
  isNotificationAccessEnabled: () => Promise<boolean>;
  openNotificationSettings: () => void;
};

const NativeNotification = NativeModules.NotificationCapture as
  | NotificationCaptureModule
  | undefined;

export const openNotificationSettings = (): void => {
  if (Platform.OS !== 'android' || !NativeNotification) {
    return;
  }
  NativeNotification.openNotificationSettings();
};

export const checkNotificationAccess = (): Promise<boolean> => {
  if (Platform.OS !== 'android' || !NativeNotification) {
    return Promise.resolve(false);
  }
  return NativeNotification.isNotificationAccessEnabled();
};

export const subscribeToPaymentNotifications = (
  onCaptured: () => void,
): (() => void) => {
  if (Platform.OS !== 'android' || !NativeNotification) {
    return () => undefined;
  }
  const emitter = new NativeEventEmitter(NativeModules.NotificationCapture);
  const sub = emitter.addListener(
    'PaymentNotification',
    (payload: {text?: string; packageName?: string; postedAt?: number}) => {
      enqueueFromAlert({
        text: payload?.text ?? '',
        packageName: payload?.packageName,
        postedAt: payload?.postedAt,
        source: 'notification',
      });
      onCaptured();
    },
  );
  return () => {
    sub.remove();
  };
};