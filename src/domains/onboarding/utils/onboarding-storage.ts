import Storage from 'expo-sqlite/kv-store';

const KEY = 'onboarding-done';

export const loadOnboardingDone = () => Storage.getItemSync(KEY) === 'true';

export const saveOnboardingDone = () => {
  Storage.setItemSync(KEY, 'true');
};
