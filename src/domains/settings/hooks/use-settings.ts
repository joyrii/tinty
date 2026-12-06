import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import {
  cancelDaily,
  hasNotificationPermission,
  requestNotificationPermission,
  scheduleDaily,
} from '@/domains/settings/utils/daily-notification';
import {
  type AppSettings,
  loadSettings,
  saveSettings,
} from '@/domains/settings/utils/settings-storage';

export const useSettings = () => {
  const [settings, setSettings] = useState(loadSettings);
  const [granted, setGranted] = useState(true);
  const notificationOn = settings.notification && granted;

  useFocusEffect(
    useCallback(() => {
      hasNotificationPermission().then(setGranted);
    }, []),
  );

  const update = (next: Partial<AppSettings>) => {
    const merged = { ...settings, ...next };
    saveSettings(merged);
    setSettings(merged);
  };

  const toggleNotification = async () => {
    if (notificationOn) {
      update({ notification: false });
      await cancelDaily();
      return true;
    }

    if (!(await requestNotificationPermission())) return false;

    setGranted(true);
    update({ notification: true });
    await scheduleDaily(settings.notificationTime);
    return true;
  };

  const changeTime = async (time: string) => {
    update({ notificationTime: time });
    if (notificationOn) await scheduleDaily(time);
  };

  return { settings, notificationOn, toggleNotification, changeTime };
};
