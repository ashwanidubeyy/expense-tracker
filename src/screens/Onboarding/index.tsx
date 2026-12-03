import React from 'react';
import {Platform, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import ScreenContainer from '../../components/ScreenContainer';
import {STRINGS} from '../../i18n/en';
import {setOnboardingDone} from '../../services/settings.service';
import {RootStackParamList} from '../../navigation/types';
import {Body, ContinueBtn, ContinueLabel, Title} from './styles';

const Onboarding = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleContinue = () => {
    setOnboardingDone();
    navigation.replace('MainTabs');
  };

  return (
    <ScreenContainer>
      <Title>{STRINGS.ONBOARDING_WELCOME}</Title>
      <Body>{STRINGS.ONBOARDING_LOCAL}</Body>
      <Body>
        {Platform.OS === 'android'
          ? STRINGS.ONBOARDING_ANDROID
          : STRINGS.ONBOARDING_IOS}
      </Body>
      <TouchableOpacity onPress={handleContinue}>
        <ContinueBtn>
          <ContinueLabel>{STRINGS.ONBOARDING_CONTINUE}</ContinueLabel>
        </ContinueBtn>
      </TouchableOpacity>
    </ScreenContainer>
  );
};

export default Onboarding;