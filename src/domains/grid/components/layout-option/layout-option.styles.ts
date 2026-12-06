import { StyleSheet } from 'react-native';

import { borderWidth, color, type Point, radius } from '@/shared/styles/tokens';

const OPTION_SIZE = 56;
const CANVAS_WIDTH = 24;
const CANVAS_HEIGHT = 40;
const CANVAS_RADIUS = 3;
const CANVAS_PADDING = 3;
const CELL_GAP = 1;
const CELL_RADIUS = 1;

export const styles = StyleSheet.create({
  option: {
    width: OPTION_SIZE,
    height: OPTION_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },

  canvas: {
    width: CANVAS_WIDTH,
    height: CANVAS_HEIGHT,
    gap: CELL_GAP,
    padding: CANVAS_PADDING,
    borderRadius: CANVAS_RADIUS,
  },

  row: {
    flex: 1,
    flexDirection: 'row',
    gap: CELL_GAP,
  },

  cell: {
    flex: 1,
    borderRadius: CELL_RADIUS,
  },
});

export const getOptionStyles = (
  selected: boolean,
  pressed: boolean,
  point: Point,
) => {
  if (selected) {
    return {
      backgroundColor: point.subtle,
      borderWidth: borderWidth.focus,
      borderColor: point.main,
    };
  }

  if (pressed) {
    return {
      backgroundColor: color.bg.sunken,
      borderWidth: borderWidth.hairline,
      borderColor: color.border.default,
    };
  }

  return {
    backgroundColor: color.bg.surface,
    borderWidth: borderWidth.hairline,
    borderColor: color.border.default,
  };
};

export const getPreviewStyles = (selected: boolean, point: Point) => {
  if (selected) {
    return {
      canvas: { backgroundColor: point.soft },
      cell: { backgroundColor: point.line },
    };
  }

  return {
    canvas: { backgroundColor: color.bg.sunken },
    cell: { backgroundColor: color.border.default },
  };
};
