import { StyleSheet } from 'react-native';

import { color, iconSize, radius, space, text } from '@/shared/styles/tokens';

export const DEFAULT_TILE_SIZE = 100;
export const BADGE_ICON_SIZE = iconSize['2xs'];

const BADGE_SIZE = 22;

export const styles = StyleSheet.create({
  tile: {
    borderRadius: radius.md,
    overflow: 'hidden',
  },

  photo: {
    width: '100%',
    height: '100%',
  },

  pressed: {
    position: 'absolute',
    inset: 0,
    backgroundColor: color.overlay.pressed,
  },

  badge: {
    position: 'absolute',
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },

  order: {
    top: space.sm,
    left: space.sm,
    backgroundColor: color.bg.surface,
  },

  orderText: {
    ...text.caption,
    color: color.text.primary,
  },

  remove: {
    top: space.sm,
    right: space.sm,
    backgroundColor: `${color.bg.inverse}99`,
  },

  memo: {
    bottom: space.sm,
    left: space.sm,
    backgroundColor: color.bg.inverse,
  },
});

export const getSizeStyles = (size: number) => ({ width: size, height: size });
