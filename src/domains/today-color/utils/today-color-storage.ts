import Storage from 'expo-sqlite/kv-store';

import { addDays, getWeekdayIndex, toDateKey } from '@/shared/utils/date';

export type TodayColor = {
  hex: string;
  rerolled: boolean;
  confirmed: boolean;
};

const getKey = (dateKey: string) => `today-color:${dateKey}`;

export const loadTodayColor = (dateKey: string) => {
  const saved = Storage.getItemSync(getKey(dateKey));
  if (!saved) return undefined;
  return JSON.parse(saved) as TodayColor;
};

export const saveTodayColor = (dateKey: string, value: TodayColor) => {
  Storage.setItemSync(getKey(dateKey), JSON.stringify(value));
};

export const loadWeekColors = (today: Date) => {
  const monday = addDays(today, -getWeekdayIndex(today));

  return Array.from({ length: 7 }, (_, index) => {
    const saved = loadTodayColor(toDateKey(addDays(monday, index)));
    if (!saved?.confirmed) return undefined;
    return saved.hex;
  });
};
