import {getDatabase} from './database';

export const getSetting = (key: string): string | null => {
  const db = getDatabase();
  const result = db.executeSync(
    'SELECT value FROM app_settings WHERE key = ? LIMIT 1;',
    [key],
  );
  const row = result?.rows?.[0] as {value: string} | undefined;
  return row?.value ?? null;
};

export const setSetting = (key: string, value: string): void => {
  const db = getDatabase();
  db.executeSync('INSERT OR REPLACE INTO app_settings (key, value) VALUES (?, ?);', [
    key,
    value,
  ]);
};

export const hasCompletedOnboarding = (): boolean =>
  getSetting('onboarding_done') === 'true';

export const setOnboardingDone = (): void => {
  setSetting('onboarding_done', 'true');
};