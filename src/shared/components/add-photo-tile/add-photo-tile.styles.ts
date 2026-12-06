import { StyleSheet } from 'react-native';

import {
  borderWidth,
  color,
  iconSize,
  radius,
  space,
  text,
} from '@/shared/styles/tokens';

export const DEFAULT_TILE_SIZE = 100;
export const ICON_SIZE = iconSize.lg;

export const styles = StyleSheet.create({
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xs,
    borderRadius: radius.md,
    borderWidth: borderWidth.focus,
    borderStyle: 'dashed',
    borderColor: color.border.strong,
  },

  label: {
    ...text.labelSm,
    color: color.text.secondary,
  },
});

export const getSizeStyles = (size: number) => ({ width: size, height: size });

export const getPressedStyles = (pressed: boolean) => {
  if (pressed) return { backgroundColor: color.border.subtle };
  return { backgroundColor: color.bg.sunken };
};
