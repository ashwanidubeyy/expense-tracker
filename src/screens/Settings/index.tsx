import React, {useEffect, useState} from 'react';
import {Platform, Switch, TouchableOpacity} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import ScreenContainer from '../../components/ScreenContainer';
import {STRINGS} from '../../i18n/en';
import {
  checkNotificationAccess,
  openNotificationSettings,
} from '../../native/notificationCapture';
import {setAutoAdd as persistAutoAdd} from '../../services/capture.service';
import {getSetting} from '../../services/settings.service';
import {setAutoAdd} from '../../store/slices/settingsSlice';
import {RootStackParamList} from '../../navigation/types';
import {RootState} from '../../store';
import {
  Body,
  LinkCard,
  LinkLabel,
  Row,
  RowLabel,
  Title,
} from './styles';

const Settings = () => {
  const dispatch = useDispatch();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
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

  const handleOpenNotifications = () => {
    openNotificationSettings();
  };

  const handleNavigatePaste = () => {
    navigation.navigate('Paste');
  };

  const handleNavigateCategories = () => {
    navigation.navigate('Categories');
  };

  const handleNavigateAnalytics = () => {
    navigation.navigate('Analytics');
  };

  const handleNavigateExport = () => {
    navigation.navigate('Export');
  };

  return (
    <ScreenContainer>
      <Title>{STRINGS.SETTINGS_TITLE}</Title>
      <Row>
        <RowLabel>{STRINGS.SETTINGS_AUTO_ADD}</RowLabel>
        <Switch value={autoAdd} onValueChange={handleAutoAdd} />
      </Row>
      {Platform.OS === 'android' ? (
        <Row>
          <RowLabel>
            {STRINGS.SETTINGS_NOTIFICATIONS}
            {notifEnabled ? ' ✓' : ''}
          </RowLabel>
          <TouchableOpacity onPress={handleOpenNotifications}>
            <LinkCard>
              <LinkLabel>{STRINGS.SETTINGS_OPEN_NOTIFICATION}</LinkLabel>
            </LinkCard>
          </TouchableOpacity>
        </Row>
      ) : null}
      <TouchableOpacity onPress={handleNavigatePaste}>
        <LinkCard>
          <LinkLabel>{STRINGS.MENU_PASTE}</LinkLabel>
        </LinkCard>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleNavigateCategories}>
        <LinkCard>
          <LinkLabel>{STRINGS.MENU_CATEGORIES}</LinkLabel>
        </LinkCard>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleNavigateAnalytics}>
        <LinkCard>
          <LinkLabel>{STRINGS.MENU_ANALYTICS}</LinkLabel>
        </LinkCard>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleNavigateExport}>
        <LinkCard>
          <LinkLabel>{STRINGS.MENU_EXPORT}</LinkLabel>
        </LinkCard>
      </TouchableOpacity>
      <Title>{STRINGS.SETTINGS_PRIVACY_TITLE}</Title>
      <Body>{STRINGS.SETTINGS_PRIVACY_BODY}</Body>
    </ScreenContainer>
  );
};

export default Settings;