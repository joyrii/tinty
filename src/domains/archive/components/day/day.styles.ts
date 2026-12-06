import { StyleSheet } from 'react-native';

import {
  borderWidth,
  color,
  type Point,
  radius,
  space,
  text,
} from '@/shared/styles/tokens';

export type DayState =
  | 'recorded'
  | 'empty'
  | 'today'
  | 'todayEmpty'
  | 'selected'
  | 'future'
  | 'outside';

const CELL_WIDTH = 44;
const CELL_HEIGHT = 58;
const RING_SIZE = 38;
const COLOR_SIZE = 30;

export const styles = StyleSheet.create({
  cell: {
    width: CELL_WIDTH,
    height: CELL_HEIGHT,
    alignItems: 'center',
    gap: space.xs,
    paddingTop: space['2xs'],
  },

  ring: {
    width: RING_SIZE,
    height: RING_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    borderWidth: borderWidth.focus,
    borderColor: 'transparent',
  },

  color: {
    width: COLOR_SIZE,
    height: COLOR_SIZE,
    borderRadius: radius.full,
  },

  day: {
    ...text.numberSm,
    color: color.text.secondary,
  },
});

export const getRingStyles = (state: DayState, point: Point) => {
  if (state === 'today') return { borderColor: point.strong };
  if (state === 'selected') return { borderColor: color.text.primary };
  return undefined;
};

export const getColorStyles = (
  state: DayState,
  dayColor: string | undefined,
  point: Point,
) => {
  if (state === 'todayEmpty') {
    return {
      borderWidth: borderWidth.focus,
      borderColor: point.line,
      borderStyle: 'dashed' as const,
    };
  }
  if (state === 'empty' || state === 'future') {
    return {
      borderWidth: borderWidth.focus,
      borderColor: color.border.default,
      borderStyle: 'dashed' as const,
    };
  }
  if (!dayColor) return undefined;
  if (state === 'recorded' || state === 'today' || state === 'selected') {
    return {
      backgroundColor: dayColor,
      borderWidth: borderWidth.hairline,
      borderColor: color.border.subtle,
      borderStyle: 'solid' as const,
    };
  }
  return undefined;
};

export const getDayStyles = (state: DayState, point: Point) => {
  if (state === 'today' || state === 'todayEmpty') {
    return { ...text.labelSm, color: point.strong };
  }
  if (state === 'future') return { color: color.text.disabled };
  return undefined;
};
