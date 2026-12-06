import { StyleSheet } from 'react-native';

import {
  getBorderColor,
  type GridBorder,
} from '@/domains/grid/utils/grid-border';
import { gridImage, type Point } from '@/shared/styles/tokens';

const RATIO = gridImage.height / gridImage.width;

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
});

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
    backgroundColor: getBorderColor(border, point),
  };
};

export const getRowStyles = (width: number, border: GridBorder) => {
  if (border === 'none') return undefined;
  return { gap: width * gridImage.gapRatio };
};

export const getEmptyCellStyles = (point: Point) => ({
  backgroundColor: point.soft,
});
