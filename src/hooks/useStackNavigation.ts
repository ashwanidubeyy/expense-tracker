import {useCallback} from 'react';
import {navigateRoot} from '../navigation/rootNavigation';
import {RootStackParamList} from '../navigation/types';

export const useStackNavigation = () => {
  const navigate = useCallback(
    <RouteName extends keyof RootStackParamList>(
      screen: RouteName,
      params?: RootStackParamList[RouteName],
    ) => {
      navigateRoot(screen, params);
    },
    [],
  );

  return {navigate};
};