import React from 'react';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {COLORS} from '../theme/colors';
import {STRINGS} from '../i18n/en';
import Home from '../screens/Home';
import History from '../screens/History';
import Inbox from '../screens/Inbox';
import Settings from '../screens/Settings';
import Onboarding from '../screens/Onboarding';
import Add from '../screens/Add';
import Categories from '../screens/Categories';
import Analytics from '../screens/Analytics';
import Export from '../screens/Export';
import Paste from '../screens/Paste';
import {hasCompletedOnboarding} from '../services/settings.service';
import {MainTabParamList, RootStackParamList} from './types';
import {navigationRef} from './rootNavigation';
import {TAB_ICONS, tabBarColors} from './tabIcons';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: COLORS.BACKGROUND,
    primary: COLORS.PRIMARY,
    card: COLORS.SURFACE,
    text: COLORS.TEXT_PRIMARY,
    border: COLORS.BORDER,
  },
};

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={({route}) => ({
      headerShown: false,
      tabBarActiveTintColor: tabBarColors.active,
      tabBarInactiveTintColor: tabBarColors.inactive,
      tabBarStyle: {
        backgroundColor: COLORS.TAB_BAR,
        borderTopColor: COLORS.BORDER,
        height: 64,
        paddingBottom: 8,
        paddingTop: 8,
        elevation: 12,
      },
      tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: '600',
      },
      tabBarIcon: ({color, size}) => {
        const Icon = TAB_ICONS[route.name];
        return Icon ? <Icon color={color} size={size} /> : null;
      },
    })}>
    <Tab.Screen name="Home" component={Home} options={{title: STRINGS.TABS_HOME}} />
    <Tab.Screen
      name="History"
      component={History}
      options={{title: STRINGS.TABS_HISTORY}}
    />
    <Tab.Screen name="Inbox" component={Inbox} options={{title: STRINGS.TABS_INBOX}} />
    <Tab.Screen
      name="Settings"
      component={Settings}
      options={{title: STRINGS.TABS_SETTINGS}}
    />
  </Tab.Navigator>
);

const AppNavigator = () => {
  const initialRoute = hasCompletedOnboarding() ? 'MainTabs' : 'Onboarding';
  return (
    <NavigationContainer ref={navigationRef} theme={navTheme}>
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{
          headerShown: true,
          headerTitle: STRINGS.APP_NAME,
          headerStyle: {backgroundColor: COLORS.SURFACE},
          headerTintColor: COLORS.PRIMARY,
          headerTitleStyle: {fontWeight: '700'},
        }}>
        <Stack.Screen
          name="Onboarding"
          component={Onboarding}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{headerShown: false}}
        />
        <Stack.Screen name="Add" component={Add} options={{title: STRINGS.ADD_TITLE}} />
        <Stack.Screen
          name="Categories"
          component={Categories}
          options={{title: STRINGS.CATEGORIES_TITLE}}
        />
        <Stack.Screen
          name="Analytics"
          component={Analytics}
          options={{title: STRINGS.ANALYTICS_TITLE}}
        />
        <Stack.Screen
          name="Export"
          component={Export}
          options={{title: STRINGS.EXPORT_TITLE}}
        />
        <Stack.Screen
          name="Paste"
          component={Paste}
          options={{title: STRINGS.PASTE_TITLE}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;