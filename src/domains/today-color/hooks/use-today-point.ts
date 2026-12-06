import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { getPoint } from '@/domains/today-color/hooks/use-today-color';
import { loadTodayColor } from '@/domains/today-color/utils/today-color-storage';
import { toDateKey } from '@/shared/utils/date';

const loadTodayPoint = () => getPoint(loadTodayColor(toDateKey(new Date())));

export const useTodayPoint = () => {
  const [point, setPoint] = useState(loadTodayPoint);

  useFocusEffect(
    useCallback(() => {
      setPoint(loadTodayPoint());
    }, []),
  );

  return point;
};
