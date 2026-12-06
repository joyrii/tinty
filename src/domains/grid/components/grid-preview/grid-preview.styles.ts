import { StyleSheet } from 'react-native';

import {
  getMarkTone,
  type GridMarkTone,
} from '@/domains/grid/components/grid-mark/grid-mark.styles';
import {
  getBorderColor,
  type GridBorder,
} from '@/domains/grid/utils/grid-border';
import { gridImage, type Point } from '@/shared/styles/tokens';

const RATIO = gridImage.height / gridImage.width;
const MARK_INSET_RATIO = 0.02;

export const styles = StyleSheet.create({
  canvas: {
    overflow: 'hidden',
  },

  row: {
    flex: 1,
    flexDirection: 'row',
  },

  cell: {
    flex: 1,
  },

  photo: {
    width: '100%',
    height: '100%',
  },

  mark: {
    position: 'absolute',
  },
});

export const getMarkHeight = (width: number) =>
  width * gridImage.mark.heightRatio;

export const getCanvasStyles = (
  width: number,
  border: GridBorder,
  point: Point,
) => {
  const size = { width, height: width * RATIO };

  if (border === 'none') return size;

  const thickness = width * gridImage.borderRatio;
  return {
    ...size,
    gap: width * gridImage.gapRatio,
    padding: thickness,
    paddingBottom: thickness * 2 + getMarkHeight(width),
    backgroundColor: getBorderColor(border, point),
  };
};

export const getMarkPosition = (width: number, border: GridBorder) => {
  if (border === 'none') {
    const inset = width * MARK_INSET_RATIO;
    return { right: inset, bottom: inset };
  }

  const thickness = width * gridImage.borderRatio;
  return { right: thickness, bottom: thickness };
};

export const getGridMarkTone = (
  border: GridBorder,
  point: Point,
): GridMarkTone => {
  const borderColor = getBorderColor(border, point);
  if (!borderColor) return 'light';
  return getMarkTone(borderColor);
};

export const getRowStyles = (width: number, border: GridBorder) => {
  if (border === 'none') return undefined;
  return { gap: width * gridImage.gapRatio };
};

export const getEmptyCellStyles = (point: Point) => ({
  backgroundColor: point.soft,
});
