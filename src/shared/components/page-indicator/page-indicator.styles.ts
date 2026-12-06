import { StyleSheet } from 'react-native';

import { color, type Point, radius, space } from '@/shared/styles/tokens';

const DOT_SIZE = 8;
const ACTIVE_WIDTH = 20;

export const styles = StyleSheet.create({
  indicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },

  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: radius.full,
    backgroundColor: color.border.default,
  },
});

export const getDotStyles = (active: boolean, point: Point) => {
  if (!active) return undefined;
  return { width: ACTIVE_WIDTH, backgroundColor: point.daily };
};
