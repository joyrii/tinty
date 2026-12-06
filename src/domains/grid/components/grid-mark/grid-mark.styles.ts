import { StyleSheet } from 'react-native';

import { contrast, font, gridImage } from '@/shared/styles/tokens';

export type GridMarkTone = keyof typeof gridImage.mark.colors;

const CHARACTER_RATIO = 108 / 120;
const GAP_RATIO = 0.19;
const FONT_RATIO = 0.9;

export const styles = StyleSheet.create({
  mark: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  word: {
    fontFamily: font.numSemiBold,
    includeFontPadding: false,
  },
});

export const getMarkStyles = (height: number, tone: GridMarkTone) => ({
  color: gridImage.mark.colors[tone],
  character: { width: height * CHARACTER_RATIO, height },
  mark: { gap: height * GAP_RATIO },
  word: {
    fontSize: height * FONT_RATIO,
    lineHeight: height,
    color: gridImage.mark.colors[tone],
  },
});

export const getMarkTone = (background: string): GridMarkTone => {
  const { dark, light } = gridImage.mark.colors;
  if (contrast(background, dark) >= contrast(background, light)) {
    return 'dark';
  }
  return 'light';
};
