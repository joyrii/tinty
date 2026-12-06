import { StyleSheet } from 'react-native';

import { color, type Point, radius, shadow } from '@/shared/styles/tokens';

const TRACK_WIDTH = 48;
const TRACK_HEIGHT = 28;
const TRACK_PADDING = 3;
const THUMB_SIZE = 22;
const DISABLED_OPACITY = 0.4;

export const HIT_SLOP = { top: 10, bottom: 10 };

export const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    width: TRACK_WIDTH,
    height: TRACK_HEIGHT,
    padding: TRACK_PADDING,
    borderRadius: radius.full,
  },

  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: radius.full,
    backgroundColor: color.bg.surface,
    ...shadow.sm,
  },

  disabled: {
    opacity: DISABLED_OPACITY,
  },
});

export const getTrackStyles = (value: boolean, point: Point) => {
  if (value) {
    return { backgroundColor: point.main, justifyContent: 'flex-end' as const };
  }
  return {
    backgroundColor: color.border.default,
    justifyContent: 'flex-start' as const,
  };
};

export const getDisabledStyles = (disabled: boolean) => {
  if (disabled) return styles.disabled;
  return undefined;
};
