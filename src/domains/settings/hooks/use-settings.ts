import { useState } from 'react';

import {
  type AppSettings,
  loadSettings,
  saveSettings,
} from '@/domains/settings/utils/settings-storage';

export const useSettings = () => {
  const [settings, setSettings] = useState(loadSettings);

  const update = (next: Partial<AppSettings>) => {
    const merged = { ...settings, ...next };
    saveSettings(merged);
    setSettings(merged);
  };

  return { settings, update };
};
