import {NavigatorScreenParams} from '@react-navigation/native';

export type MainTabParamList = {
  Home: undefined;
  History: undefined;
  Inbox: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  Add: {draftId?: string} | undefined;
  Categories: undefined;
  Analytics: undefined;
  Export: undefined;
  Paste: undefined;
};