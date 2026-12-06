import { useState } from 'react';

import {
  loadTodayColor,
  saveTodayColor,
  type TodayColor,
} from '@/domains/today-color/utils/today-color-storage';
import { brandPoint, makePoint, randomDailyHex } from '@/shared/styles/tokens';

export const getPoint = (todayColor: TodayColor | undefined) => {
  if (!todayColor?.confirmed) return brandPoint;
  return makePoint(todayColor.hex);
};

export const useTodayColor = (dateKey: string) => {
  const [todayColor, setTodayColor] = useState(() => loadTodayColor(dateKey));

  const update = (next: TodayColor) => {
    saveTodayColor(dateKey, next);
    setTodayColor(next);
  };

  const draw = () => {
    if (todayColor) return;
    update({ hex: randomDailyHex(), rerolled: false, confirmed: false });
  };

  const reroll = () => {
    if (!todayColor || todayColor.rerolled) return;
    update({ ...todayColor, hex: randomDailyHex(), rerolled: true });
  };

  const confirm = () => {
    if (!todayColor) return;
    update({ ...todayColor, confirmed: true });
  };

  return { todayColor, point: getPoint(todayColor), draw, reroll, confirm };
};
