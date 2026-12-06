import { StyleSheet } from 'react-native';

import { color, makePoint, radius, space } from '@/shared/styles/tokens';

export const sunny = makePoint(color.brand.dot);

export const ART_WIDTH = 320;
export const ART_HEIGHT = 300;
export const PHOTO_SIZE = 130;

const SOFT_CIRCLE = 220;
const DAILY_CIRCLE = 120;
const PALETTE_DOT = 30;
const EMPTY_DOT = 8;

export const styles = StyleSheet.create({
  art: {
    width: ART_WIDTH,
    height: ART_HEIGHT,
  },

  softCircle: {
    position: 'absolute',
    left: 54,
    top: 40,
    width: SOFT_CIRCLE,
    height: SOFT_CIRCLE,
    borderRadius: radius.full,
    backgroundColor: sunny.soft,
  },

  dailyCircle: {
    position: 'absolute',
    left: 70,
    top: 70,
    width: DAILY_CIRCLE,
    height: DAILY_CIRCLE,
    borderRadius: radius.full,
    backgroundColor: sunny.daily,
  },

  tintedCharacter: {
    position: 'absolute',
    left: 150,
    top: 120,
  },

  photoSunset: {
    position: 'absolute',
    left: 30,
    top: 70,
    transform: [{ rotate: '-8deg' }],
  },

  photoSea: {
    position: 'absolute',
    left: 90,
    top: 40,
  },

  photoLeaf: {
    position: 'absolute',
    left: 150,
    top: 80,
    transform: [{ rotate: '8deg' }],
  },

  photoCharacter: {
    position: 'absolute',
    left: 232,
    top: 196,
  },

  palette: {
    gap: space.lg,
    paddingTop: space['3xl'],
    paddingHorizontal: space.xl,
  },

  paletteRow: {
    flexDirection: 'row',
    gap: space.md,
  },

  paletteCell: {
    width: PALETTE_DOT,
    height: PALETTE_DOT,
    alignItems: 'center',
    justifyContent: 'center',
  },

  paletteDot: {
    width: PALETTE_DOT,
    height: PALETTE_DOT,
    borderRadius: radius.full,
  },

  emptyDot: {
    width: EMPTY_DOT,
    height: EMPTY_DOT,
    borderRadius: radius.full,
    backgroundColor: color.border.default,
  },
});

export const getPaletteDotStyles = (hex: string | null) => {
  if (!hex) return styles.emptyDot;
  return [styles.paletteDot, { backgroundColor: hex }];
};
