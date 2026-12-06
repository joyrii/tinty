import {
  AndroidImportance,
  cancelAllScheduledNotificationsAsync,
  getPermissionsAsync,
  requestPermissionsAsync,
  SchedulableTriggerInputTypes,
  scheduleNotificationAsync,
  setNotificationChannelAsync,
  setNotificationHandler,
} from 'expo-notifications';

import {
  type AppSettings,
  parseTime,
} from '@/domains/settings/utils/settings-storage';

const CHANNEL_ID = 'daily-color';
let channelId: string | undefined;

const content = {
  title: '오늘의 색이 도착했어요',
  body: '오늘은 어떤 색일까요? 틴티에서 열어 보세요.',
};

export const setupNotifications = async () => {
  setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
  try {
    await setNotificationChannelAsync(CHANNEL_ID, {
      name: '오늘의 색 알림',
      importance: AndroidImportance.DEFAULT,
    });
    channelId = CHANNEL_ID;
  } catch {
    // Expo Go에선 실패할 수 있어 기본 채널 사용
  }
};

export const hasNotificationPermission = async () => {
  const { granted } = await getPermissionsAsync();
  return granted;
};

export const requestNotificationPermission = async () => {
  const { granted } = await requestPermissionsAsync();
  return granted;
};

export const scheduleDaily = async (time: string) => {
  const { hour, minute } = parseTime(time);

  await cancelAllScheduledNotificationsAsync();
  await scheduleNotificationAsync({
    content,
    trigger: {
      type: SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
      channelId,
    },
  });
};

export const cancelDaily = () => cancelAllScheduledNotificationsAsync();

export const syncDailyNotification = async (settings: AppSettings) => {
  if (!settings.notification) return cancelDaily();
  if (!(await hasNotificationPermission())) return;
  await scheduleDaily(settings.notificationTime);
};
