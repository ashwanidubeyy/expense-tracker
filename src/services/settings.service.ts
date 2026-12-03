import {getSettingValue, upsertSettingValue} from './storage';

export const getSetting = (key: string): string | null => getSettingValue(key);

export const setSetting = (key: string, value: string): void => {
  upsertSettingValue(key, value);
};

export const hasCompletedOnboarding = (): boolean =>
  getSetting('onboarding_done') === 'true';

export const setOnboardingDone = (): void => {
  setSetting('onboarding_done', 'true');
};