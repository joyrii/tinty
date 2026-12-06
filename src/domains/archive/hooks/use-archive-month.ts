import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { getMonthWeeks, toMonthKey } from '@/domains/archive/utils/calendar';
import { loadRecordedColor, RecapColor } from '@/domains/archive/utils/recap';
import { loadRecord } from '@/domains/record/utils/record-storage';
import { getPoint } from '@/domains/today-color/hooks/use-today-color';
import {
  loadFirstDateKey,
  loadTodayColor,
} from '@/domains/today-color/utils/today-color-storage';
import { getMonthStart, toDateKey } from '@/shared/utils/date';

export type ArchiveDay = {
  date: Date;
  dateKey: string;
  color?: string;
};

const loadMonth = (month: Date) =>
  getMonthWeeks(month).map((week) =>
    week.map((date): ArchiveDay | undefined => {
      if (!date) return undefined;
      const dateKey = toDateKey(date);
      return { date, dateKey, color: loadRecordedColor(dateKey) };
    }),
  );

export const useArchiveMonth = () => {
  const todayKey = toDateKey(new Date());

  const [month, setMonth] = useState(() => getMonthStart(new Date()));
  const [weeks, setWeeks] = useState(() => loadMonth(month));
  const [point, setPoint] = useState(() => getPoint(loadTodayColor(todayKey)));
  const [firstMonthKey, setFirstMonthKey] = useState(() =>
    toMonthKey(loadFirstDateKey() ?? todayKey),
  );

  useFocusEffect(
    useCallback(() => {
      setWeeks(loadMonth(month));
      setPoint(getPoint(loadTodayColor(todayKey)));
      setFirstMonthKey(toMonthKey(loadFirstDateKey() ?? todayKey));
    }, [month, todayKey]),
  );

  const monthKey = toMonthKey(toDateKey(month));

  const colors = weeks
    .flat()
    .flatMap((day): RecapColor[] =>
      day?.color
        ? [{ dateKey: day.dateKey, day: day.date.getDate(), hex: day.color }]
        : [],
    );

  return {
    month,
    weeks,
    monthKey,
    colors,
    point,
    todayKey,
    canGoPrev: monthKey > firstMonthKey,
    canGoNext: monthKey < toMonthKey(todayKey),
    goPrev: () => setMonth(getMonthStart(month, -1)),
    goNext: () => setMonth(getMonthStart(month, 1)),
  };
};
