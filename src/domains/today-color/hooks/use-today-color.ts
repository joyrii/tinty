import { useState } from 'react';

import {
  loadTodayColor,
  saveTodayColor,
  type TodayColor,
} from '@/domains/today-color/utils/today-color-storage';
import { randomDailyHex } from '@/shared/styles/tokens';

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

  return { todayColor, draw, reroll, confirm };
};
