import { StyleSheet } from 'react-native';

import { color, radius, shadow, space } from '@/shared/styles/tokens';

export const COLUMNS = 3;
export const GAP = space.sm;

export const getSlot = (index: number, size: number) => {
  'worklet';
  return {
    x: (index % COLUMNS) * (size + GAP),
    y: Math.floor(index / COLUMNS) * (size + GAP),
  };
};

export const getGridStyles = (count: number, size: number) => {
  const rows = Math.ceil(count / COLUMNS);
  return { height: rows * size + (rows - 1) * GAP };
};

export const getSlotStyles = (index: number, size: number) => {
  const slot = getSlot(index, size);
  return { transform: [{ translateX: slot.x }, { translateY: slot.y }] };
};

export const styles = StyleSheet.create({
  tile: {
    position: 'absolute',
    top: 0,
    left: 0,
  },

  lifted: {
    borderRadius: radius.md,
    backgroundColor: color.bg.surface,
    ...shadow.lg,
  },
});
