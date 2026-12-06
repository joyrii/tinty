import { recommendLayout } from '@/domains/grid/utils/grid-layout';
import { type GridSettings } from '@/domains/record/utils/record-storage';

export const getGridSettings = (
  grid: GridSettings | undefined,
  photoCount: number,
): GridSettings =>
  grid ?? {
    layout: recommendLayout(photoCount),
    border: 'daily',
    dayLine: '',
  };
