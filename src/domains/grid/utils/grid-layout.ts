import { gridImage } from '@/shared/styles/tokens';

export type GridLayout = (typeof gridImage.layouts)[number];

export const gridSizes: Record<GridLayout, { columns: number; rows: number }> =
  {
    '2x2': { columns: 2, rows: 2 },
    '2x3': { columns: 2, rows: 3 },
    '3x3': { columns: 3, rows: 3 },
  };

export const getCellCount = (layout: GridLayout) =>
  gridSizes[layout].columns * gridSizes[layout].rows;

export const recommendLayout = (photoCount: number): GridLayout => {
  if (photoCount >= 9) return '3x3';
  if (photoCount >= 6) return '2x3';
  return '2x2';
};

export const formatLayout = (layout: GridLayout) => layout.replace('x', '×');
