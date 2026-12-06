import { StyleSheet } from 'react-native';

import { color, contrast, makePoint } from '@/shared/styles/tokens';

export type CharacterMood = 'basic' | 'rest';
export type CharacterSize = keyof typeof sizes;

export const sizes = {
  sm: { width: 36, height: 40 },
  md: { width: 64.8, height: 72 },
  lg: { width: 108, height: 120 },
};

export const DEFAULT_FILL = color.brand.dot;

export const LINE_COLOR = color.brand.navy;

export const getBodyColor = (fill: string) => {
  const ivory = color.brand.onNavy;
  const navy = color.brand.navy;
  if (contrast(fill, ivory) > contrast(fill, navy)) return makePoint(fill).line;
  return fill;
};

export const fillOpacity = {
  basic: 1,
  rest: 0.55,
};

export const styles = StyleSheet.create({
  wrapper: {
    transformOrigin: 'bottom',
  },
});
