import { gridImage, type Point } from '@/shared/styles/tokens';

export type GridBorder = 'daily' | 'ivory' | 'black' | 'none';

export const borderOptions: { key: GridBorder; label: string }[] = [
  { key: 'daily', label: '오늘의 색' },
  { key: 'ivory', label: '아이보리' },
  { key: 'black', label: '검정' },
  { key: 'none', label: '없음' },
];

export const getBorderColor = (border: GridBorder, point: Point) => {
  if (border === 'daily') return point.daily;
  if (border === 'ivory') return gridImage.borderColors.ivory;
  if (border === 'black') return gridImage.borderColors.black;
  return undefined;
};
