import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import {
  loadTodayColor,
  saveTodayColor,
} from '@/domains/today-color/utils/today-color-storage';
import { makePoint, randomDailyHex } from '@/shared/styles/tokens';

const loadDayColor = (dateKey: string) =>
  loadTodayColor(dateKey) ?? {
    hex: randomDailyHex(dateKey),
    rerolled: true,
    confirmed: true,
  };

export const useDayColor = (dateKey: string) => {
  const [dayColor, setDayColor] = useState(() => loadDayColor(dateKey));

  useFocusEffect(
    useCallback(() => {
      setDayColor(loadDayColor(dateKey));
    }, [dateKey]),
  );

  const keep = () =>
    saveTodayColor(dateKey, { ...dayColor, rerolled: true, confirmed: true });

  return { hex: dayColor.hex, point: makePoint(dayColor.hex), keep };
};
