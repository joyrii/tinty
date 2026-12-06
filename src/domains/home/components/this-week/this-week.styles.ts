import { StyleSheet } from 'react-native';

import { color, Point, space, text } from '@/shared/styles/tokens';

export const styles = StyleSheet.create({
  container: {
    gap: space.lg,
  },

  title: {
    ...text.titleSm,
    color: color.text.primary,
  },

  days: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  day: {
    alignItems: 'center',
    gap: space.xs,
  },
});

export const getDayTextStyles = (isToday: boolean, point: Point) => {
  if (isToday) return { ...text.labelSm, color: point.strong };
  return { ...text.labelSm, color: color.text.tertiary };
};
