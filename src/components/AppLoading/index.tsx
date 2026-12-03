import React from 'react';
import {ActivityIndicator} from 'react-native';
import {COLORS} from '../../theme/colors';
import {Wrap} from './styles';

const AppLoading = () => (
  <Wrap>
    <ActivityIndicator size="large" color={COLORS.PRIMARY} />
  </Wrap>
);

export default AppLoading;