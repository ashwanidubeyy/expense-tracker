import React from 'react';
import {Platform} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import AppLogo from '../../assets/AppLogo';
import PrimaryButton from '../../components/PrimaryButton';
import ScreenContainer from '../../components/ScreenContainer';
import {STRINGS} from '../../i18n/en';
import {setOnboardingDone} from '../../services/settings.service';
import {RootStackParamList} from '../../navigation/types';
import {Body, LogoWrap, Title} from './styles';

const Onboarding = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleContinue = () => {
    setOnboardingDone();
    navigation.replace('MainTabs');
  };

  return (
    <ScreenContainer>
      <LogoWrap>
        <AppLogo size={80} />
      </LogoWrap>
      <Title>{STRINGS.ONBOARDING_WELCOME}</Title>
      <Body>{STRINGS.ONBOARDING_LOCAL}</Body>
      <Body>
        {Platform.OS === 'android'
          ? STRINGS.ONBOARDING_ANDROID
          : STRINGS.ONBOARDING_IOS}
      </Body>
      <PrimaryButton
        label={STRINGS.ONBOARDING_CONTINUE}
        onPress={handleContinue}
      />
    </ScreenContainer>
  );
};

export default Onboarding;