import React, {useCallback, useEffect, useState} from 'react';
import {Platform, Pressable, Switch} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import ScreenContainer from '../../components/ScreenContainer';
import {STRINGS} from '../../i18n/en';
import {
  checkNotificationAccess,
  openNotificationSettings,
} from '../../native/notificationCapture';
import {setAutoAdd as persistAutoAdd} from '../../services/capture.service';
import {getSetting} from '../../services/settings.service';
import {setAutoAdd} from '../../store/slices/settingsSlice';
import {useStackNavigation} from '../../hooks/useStackNavigation';
import {RootState} from '../../store';
import {Body, LinkCard, LinkLabel, Row, RowLabel, Title} from './styles';

const Settings = () => {
  const dispatch = useDispatch();
  const {navigate} = useStackNavigation();
  const autoAdd = useSelector((state: RootState) => state.settings.autoAdd);
  const [notifEnabled, setNotifEnabled] = useState(false);

  useEffect(() => {
    const stored = getSetting('auto_add') === 'true';
    dispatch(setAutoAdd(stored));
    checkNotificationAccess().then((enabled: boolean) => {
      setNotifEnabled(enabled);
    });
  }, [dispatch]);

  const handleAutoAdd = (value: boolean) => {
    dispatch(setAutoAdd(value));
    persistAutoAdd(value);
  };

  const handleOpenNotifications = useCallback(() => {
    openNotificationSettings();
  }, []);

  return (
    <ScreenContainer>
      <Title>{STRINGS.SETTINGS_TITLE}</Title>
      <Row>
        <RowLabel>{STRINGS.SETTINGS_AUTO_ADD}</RowLabel>
        <Switch value={autoAdd} onValueChange={handleAutoAdd} />
      </Row>
      {Platform.OS === 'android' ? (
        <Pressable onPress={handleOpenNotifications} android_ripple={{}}>
          <LinkCard>
            <LinkLabel>
              {STRINGS.SETTINGS_OPEN_NOTIFICATION}
              {notifEnabled ? ' ✓' : ''}
            </LinkLabel>
          </LinkCard>
        </Pressable>
      ) : null}
      <Pressable onPress={() => navigate('Paste')} android_ripple={{}}>
        <LinkCard>
          <LinkLabel>{STRINGS.MENU_PASTE}</LinkLabel>
        </LinkCard>
      </Pressable>
      <Pressable onPress={() => navigate('Categories')} android_ripple={{}}>
        <LinkCard>
          <LinkLabel>{STRINGS.MENU_CATEGORIES}</LinkLabel>
        </LinkCard>
      </Pressable>
      <Pressable onPress={() => navigate('Analytics')} android_ripple={{}}>
        <LinkCard>
          <LinkLabel>{STRINGS.MENU_ANALYTICS}</LinkLabel>
        </LinkCard>
      </Pressable>
      <Pressable onPress={() => navigate('Export')} android_ripple={{}}>
        <LinkCard>
          <LinkLabel>{STRINGS.MENU_EXPORT}</LinkLabel>
        </LinkCard>
      </Pressable>
      <Title>{STRINGS.SETTINGS_PRIVACY_TITLE}</Title>
      <Body>{STRINGS.SETTINGS_PRIVACY_BODY}</Body>
    </ScreenContainer>
  );
};

export default Settings;