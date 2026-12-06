import { StyleSheet } from 'react-native';

import { color, radius, space, text } from '@/shared/styles/tokens';

const DOT_SIZE = 36;
const DAYS_IN_ROW = 7;
const DAY_WIDTH = `${Math.floor(10000 / DAYS_IN_ROW) / 100}%` as const;

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: space.md,
    padding: space.lg,
    borderRadius: radius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: color.border.subtle,
    backgroundColor: color.bg.surface,
  },

  day: {
    width: DAY_WIDTH,
    alignItems: 'center',
    gap: space.xs,
  },

  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: radius.full,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: color.border.subtle,
  },

  label: {
    ...text.caption,
    color: color.text.tertiary,
  },
});

export const getDotStyles = (hex: string) => ({
  backgroundColor: hex,
});
