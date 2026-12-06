import Storage from 'expo-sqlite/kv-store';

export type AppSettings = {
  notification: boolean;
  notificationTime: string;
};

const KEY = 'settings';

const defaultSettings: AppSettings = {
  notification: true,
  notificationTime: '09:00',
};

export const loadSettings = (): AppSettings => {
  const saved = Storage.getItemSync(KEY);
  if (!saved) return defaultSettings;
  return { ...defaultSettings, ...(JSON.parse(saved) as AppSettings) };
};

export const saveSettings = (value: AppSettings) => {
  Storage.setItemSync(KEY, JSON.stringify(value));
};

export const parseTime = (time: string) => {
  const [hour, minute] = time.split(':').map(Number);
  return { hour, minute };
};

export const toTime = (date: Date) => {
  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');
  return `${hour}:${minute}`;
};

export const formatTime = (time: string) => {
  const { hour, minute } = parseTime(time);
  const date = new Date();
  date.setHours(hour, minute);
  return date.toLocaleTimeString('ko-KR', {
    hour: 'numeric',
    minute: '2-digit',
  });
};
